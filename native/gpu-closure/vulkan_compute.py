"""Target companion: Vulkan1.0 compute with coherent host-visible storage.
This file is source-reviewed but device execution is unavailable in the authored
checkpoint. Install vulkan Python bindings, shaderc and a usable Vulkan ICD.
Use --validation only when VK_LAYER_KHRONOS_validation is installed. Layer logs
are emitted by the layer; retain stderr. The default path does not claim validation.
"""
import pathlib,struct,sys,json
from shader_compile import compile_shader

def run(validation=False):
    import vulkan as v
    compiled=compile_shader(pathlib.Path(__file__).with_name('affine.comp').read_text())
    if compiled['status']:raise RuntimeError(compiled['log'])
    layers=[x.layerName for x in v.vkEnumerateInstanceLayerProperties()]
    if validation and 'VK_LAYER_KHRONOS_validation' not in layers:raise RuntimeError('Requested validation layer unavailable')
    instance=v.vkCreateInstance(v.VkInstanceCreateInfo(pApplicationInfo=v.VkApplicationInfo(pApplicationName='Fieldwork affine',apiVersion=v.VK_MAKE_VERSION(1,0,0)),ppEnabledLayerNames=['VK_LAYER_KHRONOS_validation'] if validation else []),None)
    cleanup=[];device=None
    try:
        chosen=None
        for physical in v.vkEnumeratePhysicalDevices(instance):
            for index,q in enumerate(v.vkGetPhysicalDeviceQueueFamilyProperties(physical)):
                if q.queueCount and q.queueFlags&v.VK_QUEUE_COMPUTE_BIT:chosen=(physical,index);break
            if chosen:break
        if not chosen:raise RuntimeError('No compute queue')
        physical,family=chosen;props=v.vkGetPhysicalDeviceProperties(physical)
        device=v.vkCreateDevice(physical,v.VkDeviceCreateInfo(pQueueCreateInfos=[v.VkDeviceQueueCreateInfo(queueFamilyIndex=family,queueCount=1,pQueuePriorities=[1.0])]),None)
        queue=v.vkGetDeviceQueue(device,family,0)
        n=1003;size=n*4
        buffer=v.vkCreateBuffer(device,v.VkBufferCreateInfo(size=size,usage=v.VK_BUFFER_USAGE_STORAGE_BUFFER_BIT,sharingMode=v.VK_SHARING_MODE_EXCLUSIVE),None)
        req=v.vkGetBufferMemoryRequirements(device,buffer);memprops=v.vkGetPhysicalDeviceMemoryProperties(physical)
        flags=v.VK_MEMORY_PROPERTY_HOST_VISIBLE_BIT|v.VK_MEMORY_PROPERTY_HOST_COHERENT_BIT
        typ=next((i for i in range(memprops.memoryTypeCount) if req.memoryTypeBits&(1<<i) and memprops.memoryTypes[i].propertyFlags&flags==flags),None)
        if typ is None:
            v.vkDestroyBuffer(device,buffer,None);raise RuntimeError('Companion requires coherent host-visible storage; implement documented non-coherent fallback for other targets')
        memory=v.vkAllocateMemory(device,v.VkMemoryAllocateInfo(allocationSize=req.size,memoryTypeIndex=typ),None)
        cleanup.append(lambda:v.vkFreeMemory(device,memory,None));cleanup.append(lambda:v.vkDestroyBuffer(device,buffer,None))
        v.vkBindBufferMemory(device,buffer,memory,0)
        mapped=v.vkMapMemory(device,memory,0,size,0);mapped[:]=struct.pack('<%dI'%n,*range(n));v.vkUnmapMemory(device,memory)
        layout=v.vkCreateDescriptorSetLayout(device,v.VkDescriptorSetLayoutCreateInfo(pBindings=[v.VkDescriptorSetLayoutBinding(binding=0,descriptorType=v.VK_DESCRIPTOR_TYPE_STORAGE_BUFFER,descriptorCount=1,stageFlags=v.VK_SHADER_STAGE_COMPUTE_BIT)]),None);cleanup.append(lambda:v.vkDestroyDescriptorSetLayout(device,layout,None))
        pool=v.vkCreateDescriptorPool(device,v.VkDescriptorPoolCreateInfo(maxSets=1,pPoolSizes=[v.VkDescriptorPoolSize(type=v.VK_DESCRIPTOR_TYPE_STORAGE_BUFFER,descriptorCount=1)]),None);cleanup.append(lambda:v.vkDestroyDescriptorPool(device,pool,None))
        desc=v.vkAllocateDescriptorSets(device,v.VkDescriptorSetAllocateInfo(descriptorPool=pool,pSetLayouts=[layout]))[0]
        v.vkUpdateDescriptorSets(device,1,[v.VkWriteDescriptorSet(dstSet=desc,dstBinding=0,descriptorCount=1,descriptorType=v.VK_DESCRIPTOR_TYPE_STORAGE_BUFFER,pBufferInfo=[v.VkDescriptorBufferInfo(buffer=buffer,offset=0,range=size)])],0,None)
        pl=v.vkCreatePipelineLayout(device,v.VkPipelineLayoutCreateInfo(pSetLayouts=[layout]),None);cleanup.append(lambda:v.vkDestroyPipelineLayout(device,pl,None))
        spv=compiled['spirv'];module=v.vkCreateShaderModule(device,v.VkShaderModuleCreateInfo(codeSize=len(spv),pCode=spv),None);cleanup.append(lambda:v.vkDestroyShaderModule(device,module,None))
        pipe=v.vkCreateComputePipelines(device,v.VK_NULL_HANDLE,1,[v.VkComputePipelineCreateInfo(stage=v.VkPipelineShaderStageCreateInfo(stage=v.VK_SHADER_STAGE_COMPUTE_BIT,module=module,pName='main'),layout=pl)],None)[0];cleanup.append(lambda:v.vkDestroyPipeline(device,pipe,None))
        cp=v.vkCreateCommandPool(device,v.VkCommandPoolCreateInfo(queueFamilyIndex=family),None);cleanup.append(lambda:v.vkDestroyCommandPool(device,cp,None))
        cmd=v.vkAllocateCommandBuffers(device,v.VkCommandBufferAllocateInfo(commandPool=cp,level=v.VK_COMMAND_BUFFER_LEVEL_PRIMARY,commandBufferCount=1))[0]
        v.vkBeginCommandBuffer(cmd,v.VkCommandBufferBeginInfo(flags=v.VK_COMMAND_BUFFER_USAGE_ONE_TIME_SUBMIT_BIT))
        v.vkCmdBindPipeline(cmd,v.VK_PIPELINE_BIND_POINT_COMPUTE,pipe);v.vkCmdBindDescriptorSets(cmd,v.VK_PIPELINE_BIND_POINT_COMPUTE,pl,0,1,[desc],0,None)
        v.vkCmdDispatch(cmd,(n+63)//64,1,1)
        barrier=v.VkMemoryBarrier(srcAccessMask=v.VK_ACCESS_SHADER_WRITE_BIT,dstAccessMask=v.VK_ACCESS_HOST_READ_BIT)
        v.vkCmdPipelineBarrier(cmd,v.VK_PIPELINE_STAGE_COMPUTE_SHADER_BIT,v.VK_PIPELINE_STAGE_HOST_BIT,0,1,[barrier],0,None,0,None)
        v.vkEndCommandBuffer(cmd)
        fence=v.vkCreateFence(device,v.VkFenceCreateInfo(),None);cleanup.append(lambda:v.vkDestroyFence(device,fence,None))
        v.vkQueueSubmit(queue,1,[v.VkSubmitInfo(pCommandBuffers=[cmd])],fence);v.vkWaitForFences(device,1,[fence],True,10_000_000_000)
        mapped=v.vkMapMemory(device,memory,0,size,0);observed=struct.unpack('<%dI'%n,bytes(mapped));v.vkUnmapMemory(device,memory)
        assert observed==tuple(2*i+1 for i in range(n))
        return {'device':props.deviceName,'elements':n,'output':'all values match2*i+1','validation_requested':validation,'boundary':'compute only; no presentation/external-memory/performance assertion'}
    finally:
        if device:
            v.vkDeviceWaitIdle(device)
            for release in reversed(cleanup):release()
            v.vkDestroyDevice(device,None)
        v.vkDestroyInstance(instance,None)
if __name__=='__main__':print(json.dumps(run('--validation' in sys.argv),indent=2))
