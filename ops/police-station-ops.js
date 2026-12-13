/* AYLA OPS / Police Station Headquarters by Zeps3D.
   Original: https://sketchfab.com/3d-models/police-station-headquarters-46b7dedbe5ba4fdf9f0f5d7735232b92
   License: CC BY (attribution required).
   The licensed GLB is deliberately NOT substituted with a Sketchfab iframe:
   true gameplay requires Babylon.js geometry, navmesh and collision validation.
   The source gameplay remains active if a local model is unavailable.
*/
(function(){
  'use strict';
  const FILE='assets/environments/police-station-headquarters.glb';
  const SOURCE='https://sketchfab.com/3d-models/police-station-headquarters-46b7dedbe5ba4fdf9f0f5d7735232b92';
  const state={status:'pending-asset',source:SOURCE,path:FILE,assetLoaded:false,navReady:false};
  function install(B,scene,context){
    // Do not attempt a network download from Sketchfab; its download API
    // requires authentication. No environment swap before geometry is checked.
    state.context=context;
    const job=async()=>{
      try{
        const response=await fetch(FILE,{method:'HEAD',cache:'no-store'});
        if(!response.ok){state.status='pending-asset';return;}
        // Merely having a GLB is not enough. Verify GLB content can be imported.
        const container=await B.SceneLoader.LoadAssetContainerAsync(
          'assets/environments/','police-station-headquarters.glb',scene,undefined,'.glb');
        state.container=container;
        state.meshCount=container.meshes.length;
        state.status='asset-ready-for-layout';
        // The source scene stays active until the interior's colliders,
        // scale, safe player spawn and mission interaction sites are mapped.
        // This protects the entire mission experience from an invalid GLB.
        window.dispatchEvent(new CustomEvent('ayla-ops-asset-ready',{
          detail:{meshes:state.meshCount,path:FILE}
        }));
      }catch(error){
        state.status='asset-error';
        state.error=String(error);
        console.warn('[AYLA OPS] Environment GLB cannot be initialized:',error);
      }
    };
    job();
    return state;
  }
  window.AYLAPoliceStationOps={install,state};
})();
