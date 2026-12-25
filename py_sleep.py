_sleep=time.sleep
def _s(s):
    sys.stdout.flush();js.flush();_sleep(s)
time.sleep=_s
