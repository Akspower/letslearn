"""Optional PyTorch numerical comparison. Not executed in the recorded host.
Install a supported PyTorch build separately. The ONNX graph is created by
model_lab.py, so this recipe does not claim to test a PyTorch exporter.
"""
import torch
class Tiny(torch.nn.Module):
    def __init__(self):
        super().__init__()
        self.register_buffer('weight',torch.tensor([[1.,-1.],[2.,1.]]))
        self.register_buffer('bias',torch.tensor([-1.,.5]))
    def forward(self,x):return torch.relu(x@self.weight+self.bias)
model=Tiny().eval()
with torch.inference_mode():
    result=model(torch.tensor([[1.,2.]]))
    torch.testing.assert_close(result,torch.tensor([[4.,1.5]]))
    print(result)
