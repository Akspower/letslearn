"""Original array fixtures; Python runtime, not the browser C++ editor."""
import numpy as np
import cv2

def experiment():
    a = np.arange(6, dtype=np.float32).reshape(2,3)
    t = a.T
    assert a.strides == (12,4) and t.strides == (4,12)
    assert np.shares_memory(a,t)
    t[0,0] = 42
    assert a[0,0] == 42
    contiguous = np.ascontiguousarray(t)
    assert contiguous.flags.c_contiguous and not np.shares_memory(contiguous,a)
    rgb = np.array([[[255,128,0],[0,1,2],[3,4,5]],[[6,7,8],[9,10,11],[12,13,14]]],dtype=np.uint8)
    bgr = cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR)
    assert bgr[0,0].tolist() == [0,128,255]
    normalized = rgb.astype(np.float32)/255 - np.array([.5,.5,.5],dtype=np.float32)
    np.testing.assert_allclose(normalized[0,0],[.5,128/255-.5,-.5],atol=1e-7)
    wrapped = np.array([250],dtype=np.uint8)+np.array([10],dtype=np.uint8)
    assert wrapped.item() == 4
    nchw = np.transpose(rgb[None], (0,3,1,2)).astype(np.float32)
    correct = nchw - np.array([1,2,3],dtype=np.float32).reshape(1,3,1,1)
    wrong = nchw - np.array([1,2,3],dtype=np.float32)
    assert correct.shape == wrong.shape and not np.array_equal(correct,wrong)
    return {'shape':list(rgb.shape),'transpose_strides':list(t.strides),'normalization':normalized[0,0].tolist(),'wrong_axis_detected':True,'numpy':np.__version__,'opencv':cv2.__version__}
if __name__ == '__main__':
    print(experiment())
