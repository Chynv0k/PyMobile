async def _ask(p=''):
    sys.stdout.flush()
    return await js.ask(str(p))
async def _aw(x):
    return await x if inspect.isawaitable(x) else x
