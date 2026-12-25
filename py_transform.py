def _name(c):
    return getattr(c.func,'id',None) or getattr(c.func,'attr',None)
class T(ast.NodeTransformer):
    def __init__(s,a): s.a=a
    def visit_FunctionDef(s,n):
        s.generic_visit(n)
        if n.name not in s.a: return n
        return ast.copy_location(ast.AsyncFunctionDef(**dict(ast.iter_fields(n))),n)
    def visit_Call(s,n):
        s.generic_visit(n)
        if _name(n) not in s.a: return n
        w=ast.Call(ast.Name('_aw',ast.Load()),[n],[])
        return ast.copy_location(ast.Await(ast.copy_location(w,n)),n)
