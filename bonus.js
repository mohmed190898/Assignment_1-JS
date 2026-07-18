var createCounter = function(init) {
    let mainValue=init;
    const funcs = {increment: ()=> {   
        init++;
        return init;} 
    , decrement : ()=> 
    {
        init--;
        return init;} 
    , reset: ()=> 
    {   init = mainValue;
        return  mainValue;} 
    }
    return funcs;
    };
  const counter = createCounter(5)
  console.log(counter.increment());
  console.log(counter.reset());
  console.log(counter.decrement());