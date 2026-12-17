/** Convert supplied graph geometry to drawing steps. Action/undo strings are never executed. */
export function normalizeGraphResponse(input) {
  const fail=reason=>({ok:false,reason});
  const record=value=>value&&typeof value==='object'&&!Array.isArray(value);
  let composition=input;
  for(let depth=0;depth<6;depth++){
    if(record(composition)&&Array.isArray(composition.composition))composition=composition.composition;
    else if(record(composition)&&Object.hasOwn(composition,'value'))composition=composition.value;
    else if(Array.isArray(composition)&&Array.isArray(composition[0]))composition=composition[0];
    else break;
  }
  if(!Array.isArray(composition)||!composition.length||composition.length>500)return fail('invalid_graph_composition');
  const number=value=>typeof value==='number'&&Number.isFinite(value)?value:typeof value==='string'&&/^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/i.test(value.trim())&&Number.isFinite(Number(value))?Number(value):null;
  const coordinate=value=>{
    if(Array.isArray(value)&&value.length===2)value={x:value[0],y:value[1]};
    if(!record(value))return null;
    const x=number(value.x),y=number(value.y);
    return x!==null&&y!==null?{x,y}:null;
  };
  const byId=new Map(),referenced=new Set();
  for(const shape of composition){
    if(!record(shape))return fail('invalid_graph_shape');
    if(shape.id!=null){if(byId.has(String(shape.id)))return fail('duplicate_graph_id');byId.set(String(shape.id),shape);}
    for(const ref of Object.values(shape.subElementsIds??{}))if(typeof ref==='string')referenced.add(ref);
  }
  const point=value=>typeof value==='string'&&byId.has(value)?coordinate(byId.get(value).coords??byId.get(value)):coordinate(value?.coords??value);
  const shapes=[];
  for(const shape of composition){
    const type=shape.type??shape.tool;
    if(type==='point'){
      if(shape.subElement||referenced.has(String(shape.id)))continue;
      const p=point(shape.coords??shape.points?.[0]??shape);if(!p)return fail('invalid_graph_coordinate');
      shapes.push({type:'point',points:[p]});continue;
    }
    if(!['line','segment','ray','vector','circle'].includes(type))return fail('unsupported_graph_shape');
    const refs=shape.subElementsIds??{},coords=shape.coords??{};
    const first=shape.points?.[0]??refs.startPoint??refs.centrePoint??refs.centerPoint??refs.point1??coords.startPoint??coords.centrePoint??coords.centerPoint??coords.point1??shape.startPoint??shape.point1;
    const second=shape.points?.[1]??refs.endPoint??refs.radiusPoint??refs.point2??coords.endPoint??coords.radiusPoint??coords.point2??shape.endPoint??shape.point2;
    const a=point(first),b=point(second);
    if(!a||!b)return fail('invalid_graph_reference');
    if(a.x===b.x&&a.y===b.y)return fail('degenerate_graph_shape');
    shapes.push({type,points:[a,b]});
  }
  return shapes.length?{ok:true,shapes}:fail('empty_graph_composition');
}
