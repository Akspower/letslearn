"""Create and run a tiny original ONNX graph on CPU; no pretrained weights."""
import numpy as np
import onnx
from onnx import helper, TensorProto, numpy_helper
import onnxruntime as ort
from artifacts import digest

def experiment(directory):
    weights=np.array([[1,-1],[2,1]],dtype=np.float32)
    bias=np.array([-1,.5],dtype=np.float32)
    graph=helper.make_graph([
        helper.make_node('MatMul',['x','w'],['product']),
        helper.make_node('Add',['product','b'],['preactivation']),
        helper.make_node('Relu',['preactivation'],['y'])],
        'fieldwork_original',
        [helper.make_tensor_value_info('x',TensorProto.FLOAT,[1,2])],
        [helper.make_tensor_value_info('y',TensorProto.FLOAT,[1,2])],
        [numpy_helper.from_array(weights,'w'),numpy_helper.from_array(bias,'b')])
    model=helper.make_model(graph,opset_imports=[helper.make_opsetid('',13)],ir_version=8)
    onnx.checker.check_model(model)
    path=directory/'tiny.onnx';onnx.save(model,str(path))
    session=ort.InferenceSession(str(path),providers=['CPUExecutionProvider'])
    comparisons=[]
    for values in [[1,2],[-1,-2],[0,0]]:
        x=np.array([values],dtype=np.float32)
        expected=np.maximum(x@weights+bias,0)
        output=session.run(['y'],{'x':x})[0]
        np.testing.assert_allclose(output,expected,atol=1e-6,rtol=1e-6)
        comparisons.append({'input':values,'output':output.tolist(),'max_abs':float(np.max(np.abs(output-expected)))})
    return {'sha256':digest(path.read_bytes()),'operators':[n.op_type for n in model.graph.node],'opset':13,'ir':8,'providers':session.get_providers(),'comparisons':comparisons,'onnx':onnx.__version__,'onnxruntime':ort.__version__}
