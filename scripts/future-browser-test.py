#!/usr/bin/env python3
"""Dependency-free ChromeDriver regression suite for the concept and site entry points.
Requires matching Chrome/ChromeDriver on PATH (included on GitHub ubuntu-latest).
Uses an isolated local static server; no external requests or real device permissions.
"""
import contextlib, http.server, json, os, shutil, socket, subprocess, threading, time
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import HTTPError
ROOT = Path(__file__).resolve().parents[1]
def port():
    with socket.socket() as s:
        s.bind(('127.0.0.1', 0))
        return s.getsockname()[1]
def wait(fn, seconds=12):
    stop=time.monotonic()+seconds
    while time.monotonic()<stop:
        try:
            result=fn()
            if result: return result
        except (OSError,HTTPError): pass
        time.sleep(.1)
    raise AssertionError('condition did not become true')
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
class Browser:
    def __init__(self, endpoint): self.endpoint=endpoint;self.session=None
    def request(self,method,path,data=None):
        req=Request(self.endpoint+path,method=method,data=None if data is None else json.dumps(data).encode(),headers={'Content-Type':'application/json'})
        try:
            with urlopen(req,timeout=90) as r:return json.load(r)['value']
        except HTTPError as e:raise AssertionError(e.read().decode()) from e
    def run(self,method,path,data=None):return self.request(method,'/session/'+self.session+path,data)
    def js(self,script,*args):return self.run('POST','/execute/sync',{'script':script,'args':args})
    def find(self,selector):
        return self.run('POST','/element',{'using':'css selector','value':selector})['element-6066-11e4-a52e-4f735466cecf']
    def click(self,selector):
        self.js('document.querySelector(arguments[0]).scrollIntoView({block:"center",inline:"nearest",behavior:"instant"})',selector)
        time.sleep(.25)
        self.run('POST','/element/'+self.find(selector)+'/click',{})
    def type(self,selector,text):
        self.js('document.querySelector(arguments[0]).scrollIntoView({block:"center",behavior:"instant"})',selector)
        self.run('POST','/element/'+self.find(selector)+'/value',{'text':text})
    def go(self,url):self.run('POST','/url',{'url':url})
    def size(self,w,h):self.run('POST','/window/rect',{'width':w,'height':h})
    def text(self,selector):return self.js('return document.querySelector(arguments[0]).textContent',selector)
    def shown(self,selector):return self.js('const n=document.querySelector(arguments[0]);return !!n&&n.getClientRects().length>0',selector)
    def assert_shown(self,selector):assert self.shown(selector),selector
    def rect(self,selector):return self.js('const r=document.querySelector(arguments[0]).getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}',selector)
    def drag(self,selector,dx,dy):
        r=self.rect(selector);x=round(r['x']+r['w']/2);y=round(r['y']+r['h']/2)
        self.run('POST','/actions',{'actions':[{'type':'pointer','id':'mouse','parameters':{'pointerType':'mouse'},'actions':[{'type':'pointerMove','duration':0,'x':x,'y':y,'origin':'viewport'},{'type':'pointerDown','button':0},{'type':'pointerMove','duration':250,'x':x+dx,'y':y+dy,'origin':'viewport'},{'type':'pointerUp','button':0}]}]})
        self.run('DELETE','/actions')
def test(b,base):
    b.size(1440,1050)
    b.go(base+'/future-desktop.html');b.click('#power-on');b.click('#skip-boot')
    wait(lambda:b.shown('.sim-window[data-app=files]'))
    assert 'Interactive Concept' in b.text('h1')
    # File system, navigation, preview.
    b.js('document.querySelector("#desktop").scrollIntoView({block:"center",behavior:"instant"})')
    time.sleep(.3)
    b.click('.file-row:first-of-type') # first item is Welcome.txt
    assert 'simulated desktop' in b.text('.file-preview')
    b.click('.file-sidebar button:nth-child(3)')
    assert '/System' in b.text('.file-path')
    # Window drag and resize with trusted pointer actions; keyboard movement as well.
    b.js('document.querySelector("#desktop").scrollIntoView({block:"center",behavior:"instant"})')
    before=b.rect('.sim-window[data-app=files]')
    b.drag('.window-title',45,30)
    after=b.rect('.sim-window[data-app=files]')
    assert after['x']>before['x']+20 and after['y']>before['y']+10,(before,after)
    before=after
    b.drag('.resize-grip',35,25)
    after=b.rect('.sim-window[data-app=files]')
    assert after['w']>before['w']+10 and after['h']>before['h']+10,(before,after)
    b.click('.sim-window[data-app=files] [aria-label="Maximize window"]')
    assert b.rect('.sim-window[data-app=files]')['w']>after['w']
    b.click('.sim-window[data-app=files] [aria-label="Restore window"]')
    b.click('.sim-window[data-app=files] [aria-label="Minimize window"]')
    wait(lambda:not b.shown('.sim-window[data-app=files]'))
    b.click('.dock-app[aria-label="Atlas (minimized)"]')
    b.assert_shown('.sim-window[data-app=files]')
    # Launcher + terminal commands.
    b.click('[data-panel=launcher]');b.assert_shown('#launcher-panel')
    b.click('#launcher-apps button:nth-child(2)')
    b.type('.shell-form input','pwd');b.click('.shell-run')
    assert '/Home' in b.text('.shell-output')
    b.type('.shell-form input','cat /System/Kernel.txt');b.click('.shell-run')
    assert 'Future kernel' in b.text('.shell-output')
    b.type('.shell-form input','echo <script>');b.click('.shell-run')
    assert '<script>' in b.text('.shell-output')
    # Search to open a file; close shell.
    b.click('.sim-window[data-app=terminal] .close-window')
    wait(lambda:not b.shown('.sim-window[data-app=terminal]'))
    b.click('[data-panel=search]');b.type('#system-search','Roadmap.txt');b.click('#search-results button')
    assert 'Future work' in b.text('.file-preview')
    # Workspaces and simulated monitor.
    b.click('[data-space="1"]');assert not b.shown('.sim-window[data-app=files]')
    b.click('.dock-app[aria-label="Pulse"]')
    b.assert_shown('.resource-card')
    wait(lambda:'%' in b.text('.metric-reading'))
    b.click('[data-panel=control]');b.click('#control-content [aria-label="Simulated network"]')
    assert b.js('return document.querySelector("#control-content [aria-label=\\"Simulated network\\"]").getAttribute("aria-pressed")')=='false'
    b.click('#control-content .panel-action')
    b.click('.settings-view [aria-label="Camera"]')
    assert b.js('return document.querySelector(".settings-view [aria-label=Camera]").getAttribute("aria-pressed")')=='true'
    b.click('[data-panel=notifications]');assert 'Camera' in b.text('#notifications-content')
    b.click('#notifications-content .panel-action');assert 'Camera' not in b.text('#notifications-content')
    b.click('#notifications-panel [data-dismiss]')
    b.click('[data-space="2"]')
    b.click('.dock-app[aria-label="Settings"]')
    b.click('.choice-row button:nth-child(2)')
    assert b.js('return document.querySelector("#desktop").dataset.theme')=='light'
    b.click('[data-paper=horizon]')
    assert b.js('return document.querySelector("#desktop").dataset.wallpaper')=='horizon'
    b.click('#boot-toggle');b.assert_shown('#boot-overlay')
    wait(lambda:not b.shown('#boot-overlay'))
    b.click('#tour-toggle');wait(lambda:b.js('return document.querySelector("#tour-toggle").getAttribute("aria-pressed")==="true"'))
    time.sleep(3);b.click('#tour-toggle')
    b.click('#sleep-desktop');b.assert_shown('#power-on')
    b.click('#power-on');b.assert_shown('#open-settings')
    b.click('#reboot-desktop');b.click('#power-cancel')
    b.click('#reboot-desktop');b.click('#power-accept');b.click('#skip-boot')
    assert b.js('return document.querySelector("#desktop").dataset.wallpaper')=='horizon'
    b.click('#shutdown-desktop');b.click('#power-accept');b.assert_shown('#power-on')
    b.click('#power-on');b.click('#skip-boot')
    b.click('#open-settings');b.assert_shown('.sim-window[data-app=settings]')
    b.click('#reset-desktop');b.click('#power-accept');b.assert_shown('.sim-window[data-app=files]')
    assert b.js('return document.querySelector("#desktop").dataset.theme')=='dark'
    # Fullscreen, application catalog and persistent cross-app workflows.
    b.click('#fullscreen-toggle')
    wait(lambda:b.js('return document.fullscreenElement!==null||document.body.classList.contains("immersive-fallback")'))
    wait(lambda:b.js('return document.querySelector("#fullscreen-toggle").getAttribute("aria-pressed")==="true"'))
    b.click('#fullscreen-toggle')
    wait(lambda:b.js('return !document.fullscreenElement&&!document.body.classList.contains("immersive-fallback")'))
    # Create file in Atlas, edit in Draft, then read through Shell.
    b.type('.file-actions input','CI-note.txt');b.click('.file-actions button:first-of-type')
    b.click('[data-panel=search]');b.type('#system-search','CI-note.txt');b.click('#search-results button')
    b.click('.file-preview button:first-of-type')
    b.type('.sim-window[data-app=editor] textarea','Persistent simulator workflow')
    b.click('.sim-window[data-app=editor] .app-row button:nth-of-type(2)')
    assert 'Saved to virtual disk' in b.text('.sim-window[data-app=editor] .app-result')
    b.click('.sim-window[data-app=editor] .close-window')
    b.click('.dock-app[aria-label="Shell"]')
    b.type('.shell-form input','cat CI-note.txt');b.click('.shell-run')
    assert 'Persistent simulator workflow' in b.text('.shell-output')
    b.click('.sim-window[data-app=terminal] .close-window')
    # Discover all apps and launch optional apps through catalog.
    b.click('[data-panel=launcher]')
    assert b.js('return document.querySelectorAll("#launcher-apps button").length')==28
    b.type('#launcher-filter','Calculate');b.click('#launcher-apps button')
    b.assert_shown('.sim-window[data-app=calculator]')
    for field,value in [('[aria-label="First number"]','7'),('[aria-label="Second number"]','5')]:
        b.run('POST','/element/'+b.find(field)+'/clear',{});b.type(field,value)
    b.click('.sim-window[data-app=calculator] .app-action')
    assert b.text('.calc-display')=='12'
    b.click('.sim-window[data-app=calculator] .close-window')
    # Each app must open and expose a functional body, not an empty placeholder.
    for app in ['Draft','Depot','Flow','Volumes','Link','Relay','Trace','Devices','System','Orbit','Calendar','Focus','Studio','Workbench','Archive','Post','People','Grid','Reader','Tempo','Frames','Journal']:
        b.click('[data-panel=launcher]');b.type('#launcher-filter',app)
        b.click('#launcher-apps button[aria-label^="'+app+'"]')
        assert b.js('return [...document.querySelectorAll(".sim-window:not([hidden])")].some(x=>x.getAttribute("aria-label")===arguments[0]+" application"&&x.querySelector(".window-body").children.length>0)',app),app
        if app=='Relay':
            b.click('.sim-window[data-app=updates] .app-row button:nth-child(2)')
            b.click('.sim-window[data-app=updates] .app-row button:nth-child(3)')
            assert '0.2' in b.text('.sim-window[data-app=updates] .advanced-app')
            b.click('.sim-window[data-app=updates] .app-row button:nth-child(4)')
            assert '0.1' in b.text('.sim-window[data-app=updates] .advanced-app')
        if app=='Volumes':
            b.click('.sim-window[data-app=disk] .app-card .app-action:first-child')
            assert 'Snapshot captured' in b.text('.sim-window[data-app=disk] .app-result')
        if app=='Focus':
            b.type('[aria-label="New task"]','Review snarOS');b.click('.sim-window[data-app=tasks] .app-row .app-action')
            assert 'Review snarOS' in b.text('.sim-window[data-app=tasks] .app-list')
            b.click('.sim-window[data-app=tasks] .app-list .app-action:first-child')
            assert '✓ Review snarOS' in b.text('.sim-window[data-app=tasks] .app-list')
        if app=='Studio':
            b.click('.pixel-cell:first-child');b.click('.sim-window[data-app=studio] .app-row .app-action:nth-of-type(3)')
            assert 'Sketch saved' in b.text('.sim-window[data-app=studio] .app-result')
        if app=='Grid':
            b.type('[aria-label="Cell A1"]','15');b.type('[aria-label="Cell A2"]','5')
            assert '20' in b.text('.sheet-totals')
            b.click('.sim-window[data-app=sheets] .app-row .app-action:last-of-type')
            assert 'CSV saved' in b.text('.sim-window[data-app=sheets] .app-result')
        b.click('.sim-window[aria-label="'+app+' application"] .close-window')
    # Reload and confirm file and optional app persisted in the browser.
    b.go(base+'/future-desktop.html');b.click('#power-on');b.click('#skip-boot');wait(lambda:b.shown('.sim-window[data-app=files]'))
    assert 'CI-note.txt' in b.text('.file-list')
    b.click('[data-panel=search]');b.type('#system-search','CI-note.txt');b.click('#search-results button')
    assert 'Persistent simulator workflow' in b.text('.file-preview')
    b.click('.sim-window[data-app=files] [aria-label="Snap window left"]')
    assert b.rect('.sim-window[data-app=files]')['w']<b.rect('#desktop')['w']*.6
    b.click('.sim-window[data-app=files] [aria-label="Snap window right"]')
    assert b.rect('.sim-window[data-app=files]')['x']>b.rect('#desktop')['x']+100
    # Architecture layers, component-specific diagrams and pause.
    for component in ['processes','graphics','security','filesystem','network','resources','kernel','scheduler','memory','hardware']:
        b.click('[data-component='+component+']')
        assert b.js('return document.querySelector("#component-graphic").dataset.component')==component
        assert len(b.text('#component-validation'))>15
    b.click('#flow-toggle')
    assert b.js('return document.querySelector(".arch-shell").classList.contains("flow-paused")')
    # Responsive sizing and every workspace/app remains reachable.
    for width in [768,390,320]:
        b.size(max(width,500),900);b.run('POST','/goog/cdp/execute',{'cmd':'Emulation.setDeviceMetricsOverride','params':{'width':width,'height':900,'deviceScaleFactor':1,'mobile':False}});time.sleep(.3)
        assert b.js('return document.documentElement.scrollWidth<=window.innerWidth+1'),width
        b.click('[data-space="1"]');b.click('[data-panel=launcher]');b.click('#launcher-apps button:nth-child(4)')
        b.assert_shown('.sim-window[data-app=settings]')
        assert b.rect('.sim-window[data-app=settings]')['w']<=b.rect('#desktop')['w']
        b.click('.sim-window[data-app=settings] .close-window')
        b.click('[data-space="0"]')
    # Reduced-motion computed rules.
    b.run('POST','/goog/cdp/execute',{'cmd':'Emulation.setEmulatedMedia','params':{'features':[{'name':'prefers-reduced-motion','value':'reduce'}]}})
    assert b.js('return getComputedStyle(document.querySelector(".wallpaper-shape")).animationName')=='none'
    b.click('#boot-toggle');b.click('#skip-boot');assert not b.shown('#boot-overlay')
    b.run('POST','/goog/cdp/execute',{'cmd':'Emulation.clearDeviceMetricsOverride','params':{}})
    b.size(1440,1050)
    # Homepage, shell examples, search and handbook navigation.
    b.go(base+'/index.html');wait(lambda:b.shown('#metricPhases'))
    assert b.js('return document.querySelectorAll("footer a[href=\\"future-desktop.html\\"]").length')==1
    assert b.js('return document.querySelectorAll("header a[href=\\"future-desktop.html\\"]").length')==0
    assert b.text('#metricPhases')=='100'
    assert b.text('#metricComplete')=='83'
    b.js('document.querySelector("#termSamples button:last-child").click()')
    assert "8192" in b.text('#bootOutput')
    b.click('#openSearch')
    b.type('#siteQuery','grep')
    assert b.js('return document.querySelector("#siteResults a").hash')=='#implementation-phase-66'
    b.click('#dismissSearch')
    b.click('#menuBtn')
    b.assert_shown('#siteMenu')
    assert b.js('return [...document.querySelectorAll("#menuGroups a")].every(a => !a.getAttribute("href").startsWith("#") || document.getElementById(a.hash.slice(1)))')
    b.type('#menuFilter','build')
    assert b.js('return document.querySelectorAll("#menuGroups a:not([hidden])").length') == 2
    b.click('#menuClose')
    assert b.js('return document.querySelector(".phase-row").dataset.phase')=='100'
    assert b.js('return document.querySelectorAll(".phase-example").length')==100
    assert b.js('return document.querySelectorAll(".pipe-stages button").length')==4
    b.js('document.querySelector(".pipe-stages button:last-child").click()')
    assert '113' in b.text('#pipe-note')
    b.js('document.getElementById("nextPage").click()')
    assert b.js('return document.querySelector(".phase-row").dataset.phase')=='90'
    b.js('document.getElementById("backPage").click()')
    b.click('#themeBtn')
    b.go(base+'/index.html#handbook');wait(lambda:b.js('return location.hash==="#handbook"'))
    b.go(base+'/donate.html');assert b.js('return document.querySelectorAll("footer a[href=\\"future-desktop.html\\"]").length')==1
    b.click('footer a[href="future-desktop.html"]');wait(lambda:b.shown('#desktop'))
    logs=b.run('POST','/log',{'type':'browser'})
    bad=[x for x in logs if x.get('level')=='SEVERE' and ('Content Security Policy' in x.get('message','') or 'Uncaught' in x.get('message',''))]
    assert not bad,bad
    print('PASS: fullscreen, all 28 apps, persistent editable files, application catalog, calculator, browser desktop apps, trusted pointer drag/resize, minimize/restore/close, search, permissions, notification, themes, boot/tour, architecture, responsive layouts, reduced motion, existing pages and CSP runtime')
def main():
    chrome=shutil.which('google-chrome') or shutil.which('chromium') or shutil.which('chromium-browser')
    driver=shutil.which('chromedriver')
    if not chrome or not driver: raise SystemExit('Chrome and matching ChromeDriver are required for browser regression.')
    from functools import partial
    with http.server.ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(ROOT))) as server:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        driver_port=port()
        with subprocess.Popen([driver,'--port='+str(driver_port)],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL) as proc:
            b=Browser('http://127.0.0.1:'+str(driver_port))
            try:
                wait(lambda:b.request('GET','/status').get('ready'))
                caps={'browserName':'chrome','goog:chromeOptions':{'binary':chrome,'args':['--headless=new','--no-sandbox','--disable-dev-shm-usage','--window-size=1440,1050']},'goog:loggingPrefs':{'browser':'ALL'}}
                b.session=b.request('POST','/session',{'capabilities':{'alwaysMatch':caps}})['sessionId']
                test(b,'http://127.0.0.1:'+str(server.server_port))
            finally:
                if b.session:
                    with contextlib.suppress(Exception):b.run('DELETE','')
                proc.terminate()
if __name__=='__main__':main()
