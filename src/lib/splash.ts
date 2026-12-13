export const splashInitScript = `(function(){try{
    var dataset=document.documentElement.dataset;
    if(location.hash)dataset.initialFragment=location.hash;
    if(dataset.initialFragment||matchMedia('(prefers-reduced-motion: reduce)').matches)dataset.splash='seen';
}catch(e){}})();`;
