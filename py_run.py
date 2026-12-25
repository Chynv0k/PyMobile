async def _run(src,name):
    importlib.invalidate_caches()
    for f in os.listdir('.'):
        if f.endswith('.py'): sys.modules.pop(f[:-3],None)
    try:
        tree=ast.parse(src,name)
        a={'input'}
        fs=[n for n in ast.walk(tree) if isinstance(n,ast.FunctionDef) and not n.name.startswith('__')]
        for _ in fs:
            for f in fs:
                if any(isinstance(c,ast.Call) and _name(c) in a for c in ast.walk(f)): a.add(f.name)
        tree=ast.fix_missing_locations(T(a).visit(tree))
        r=eval(compile(tree,name,'exec',flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT),{'__name__':'__main__','input':_ask,'_aw':_aw})
        if inspect.iscoroutine(r): await r
    except SystemExit: pass
    except BaseException as e:
        if isinstance(e,SyntaxError): line,msg=e.lineno,e.msg
        else:
            msg=str(e)
            line=next((f.lineno for f in reversed(traceback.extract_tb(e.__traceback__)) if f.filename==name),None)
        return json.dumps([type(e).__name__,msg,line])
    finally:
        sys.stdout.flush();sys.stderr.flush()
