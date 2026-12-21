"""Test a loopback-only copy of Phase III. No deployment, credentials, vendor links or form submission."""
import sys, time, traceback
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select, WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

engine = sys.argv[1]
if engine == "firefox":
    options = webdriver.FirefoxOptions()
    options.add_argument("-headless")
    driver = webdriver.Firefox(options=options)
elif engine == "safari":
    driver = webdriver.Safari()
else:
    raise ValueError("Unrecognized browser")
base = "http://127.0.0.1:3000"
paths = ["/", "/collections", "/collections/ocean", "/events", "/plan", "/inquiry", "/internal/wave-season"]
widths = [320, 375, 430, 768, 1024, 1440]
failures = []
count = 0
wait = WebDriverWait(driver, 35)

def measure(i, path):
    driver.switch_to.default_content()
    controls = wait.until(lambda d: d.find_elements(By.CSS_SELECTOR, "main select") if len(d.find_elements(By.CSS_SELECTOR, "main select")) == 2 else False)
    Select(controls[1]).select_by_value(path)
    Select(controls[0]).select_by_value(str(i))
    wait.until(lambda d: "Viewport %spx" % widths[i] in d.find_element(By.CSS_SELECTOR, "[role=status]").text)
    wait.until(lambda d:d.execute_script("const f=document.querySelector('iframe'); return f && f.contentWindow.location.pathname===arguments[0] && f.contentDocument.readyState==='complete' && !!f.contentDocument.querySelector('main h1')", path))
    driver.switch_to.frame(driver.find_element(By.CSS_SELECTOR,"iframe"))
    wait.until(lambda d:d.execute_script("return !!document.querySelector('.nv-wordmark') && !!document.querySelector('main h1')"))
    return driver.execute_script("""const doc=document.documentElement,m=document.querySelector('.nv-wordmark'),b=document.querySelector('header button'),cta=document.querySelector('.nv-discovery-float');return {path:location.pathname,inner:innerWidth,width:doc.clientWidth,scroll:doc.scrollWidth,wordmark:m.textContent.trim(),fit:m.scrollWidth<=m.clientWidth+1&&m.getBoundingClientRect().right<=b.getBoundingClientRect().left+1,ga:!!document.querySelector('script[src*="googletagmanager.com/gtag"]'),cta:!!cta&&cta.getBoundingClientRect().width>0}""")

def state():
    return driver.execute_script("""const c=document.querySelector('.nv-discovery-float');return {cta:!!c&&!!c.getBoundingClientRect().width,panel:!!document.querySelector('[data-nv-analytics-panel]'),menu:document.querySelector('header').getAttribute('data-nv-navigation-open'),ga:!!document.querySelector('script[src*="googletagmanager.com/gtag"]')}""")

def click_text(text, tag="button"):
    wait.until(EC.element_to_be_clickable((By.XPATH, f"//{tag}[normalize-space(.)='{text}']"))).click()

try:
    print("Native browser:", engine, driver.capabilities.get("browserVersion"), flush=True)
    driver.get(base + "/internal/device-review")
    for path in paths:
        for i, width in enumerate(widths):
            try:
                out = measure(i, path)
                assert out["path"] == path and out["inner"] == width, "wrong frame"
                assert out["scroll"] <= out["width"] + 1, f"overflow: {out['scroll']-out['width']}px"
                assert out["wordmark"] == "NEXVOYAGE COLLECTIVE" and out["fit"], "wordmark clipping"
                assert not out["ga"], "preview analytics vendor tag present"
                if path.startswith("/internal/"): assert not out["cta"], "unexpected internal CTA"
                count += 1
                print(f"PASS {engine} {width}px {path}", flush=True)
            except Exception as e:
                failures.append(f"{width}px {path}: {type(e).__name__}: {str(e)[:150]}")
                print("FAIL", failures[-1], flush=True)
    # Run each interactive check in a top-level tab rather than an embedded,
    # potentially clipped review frame. Preserve actual WebDriver clicks.
    driver.switch_to.default_content()
    driver.set_window_size(450, 900)

    def open_page(path):
        driver.get(base + path)
        wait.until(lambda d: d.execute_script("return document.readyState==='complete' && !!document.querySelector('main h1')"))

    def overlay():
        open_page("/plan")
        wait.until(lambda d: state()["panel"])
        assert not state()["cta"], "CTA overlaps consent"
        print("Overlay: initial panel and CTA suppression verified", flush=True)
        click_text("Decline")
        wait.until(lambda d:state()["cta"] and not state()["panel"])
        print("Overlay: decline and CTA restoration verified", flush=True)
        wait.until(EC.element_to_be_clickable((By.CSS_SELECTOR,"header button"))).click()
        wait.until(lambda d:state()["menu"]=="true" and not state()["cta"])
        print("Overlay: menu open and CTA suppression verified", flush=True)
        wait.until(EC.element_to_be_clickable((By.CSS_SELECTOR,'#navigation-directory button[aria-label="Close menu"]'))).click()
        wait.until(lambda d:state()["menu"]=="false" and state()["cta"])
        print("Overlay: menu close and CTA restoration verified", flush=True)
        click_text("Analytics preferences")
        print("Overlay: preferences clicked", flush=True)
        wait.until(lambda d:state()["panel"] and not state()["cta"])
        click_text("Decline")
        wait.until(lambda d:state()["cta"] and not state()["panel"] and not state()["ga"])

    def imagery():
        open_page("/collections")
        for p in ["/collections/ocean.webp","/collections/holiday.webp"]:
            img = driver.find_element(By.CSS_SELECTOR, f'img[src="{p}"]')
            driver.execute_script("arguments[0].scrollIntoView({block:'center'})",img)
            wait.until(lambda d:d.execute_script("return arguments[0].complete && arguments[0].naturalWidth===1200",img))

    def filter_events():
        open_page("/events")
        click_text("Music")
        wait.until(lambda d:d.find_element(By.XPATH,"//button[normalize-space(.)='Music']").get_attribute("aria-pressed")=="true")

    def inquiry():
        open_page("/collections/ocean")
        link=driver.find_element(By.CSS_SELECTOR,'main a[href^="/inquiry?collection="]')
        link.click()
        wait.until(lambda d:d.execute_script("return location.pathname==='/inquiry' && document.querySelector('input[placeholder=Optional]')?.value==='The Ocean Collection'"))
        assert not driver.find_element(By.XPATH,"//button[normalize-space(.)='Submit Inquiry']").is_enabled()

    for name, test in [("overlay transitions",overlay),("local collection imagery",imagery),("Event Ledger filter",filter_events),("inquiry prefill and disabled submission",inquiry)]:
        try:
            test()
            print("PASS "+name, flush=True)
        except Exception as e:
            failures.append(name+": "+type(e).__name__+": "+str(e)[:150])
            print("FAIL",failures[-1],flush=True)
            traceback.print_exc()
            try: print("State:",state(),flush=True)
            except Exception: pass
    print(f"RESULT {engine} {count}/42 layout cases passed; {len(failures)} failed",flush=True)
    if failures: raise AssertionError("; ".join(failures))
finally:
    driver.quit()
