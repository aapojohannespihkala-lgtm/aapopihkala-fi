import {test,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import ts from 'typescript';

const candidateId='p186e-x1-d2015-electrical-source-label-anchors-p28-corrected';
const reviewId=candidateId+'-review';

// Execute the actual final viewer bootstrap, including its awaited call order.
// Browser cases below also exercise the real URL predicate and page startup.
async function sourceBootstrap(exactP186e:boolean,exactC70=false,exactC80=false,exactHi12=false,exactHi13=false,exactHi14=false,exactHi18=false,exactHi19=false,exactHi20=false,start:'none'|'loads'|'fails'='none'){
  const source=readFileSync('src/pages/private-model/index.astro','utf8');
  const tail=source.slice(source.lastIndexOf('      void (async () => {'));
  const end='      })();';
  const program=tail.slice(0,tail.indexOf(end)+end.length).trim().replace(/^void /,'');
  // Preserve actual bootstrap semantics while erasing Astro TypeScript annotations.
  const jsProgram=ts.transpileModule(program,{
    compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.None},
  }).outputText;
  const startCandidate={id:'pinned-start'};
  const calls:string[]=[],canvas={dataset:{} as Record<string,string>};
  const candidate=exactP186e?{id:candidateId}:null;
  await runInNewContext(jsProgram,{
    window:{location:{search:exactP186e?'?review='+reviewId:'',hash:''}},
    DESKTOP_START_CANDIDATE_ID:startCandidate.id,
    runDesktopStartupAttempt:async(_id:string,load:()=>Promise<boolean>)=>await load()?'loaded':'failed',
    workTestSelect:{value:startCandidate.id},deskEnterWholeBuilding:()=>{},deskStartFrame:()=>{},
    deskSync:()=>{},syncCameraLinkAvailability:()=>{},requestedCameraLink:null,
    console:{warn:(name:string)=>{calls.push('WARN:'+name);}},
    hi20DirectRequested:exactHi20,
    hi19DirectRequested:exactHi19,
    hi18DirectRequested:exactHi18,
    hi14DirectRequested:exactHi14,
    hi13DirectRequested:exactHi13,
    hi12DirectRequested:exactHi12,
    c70DirectRequested:exactC70,
    c80DirectRequested:exactC80,
    loadProtectedHi20:async()=>{calls.push('HI20_WORK_TEST');},
    loadProtectedHi19:async()=>{calls.push('HI19_WORK_TEST');},
    loadProtectedHi18:async()=>{calls.push('HI18_WORK_TEST');},
    loadProtectedHi14:async()=>{calls.push('HI14_WORK_TEST');},
    loadProtectedHi13:async()=>{calls.push('HI13_WORK_TEST');},
    loadProtectedHi12:async()=>{calls.push('HI12_WORK_TEST');},
    loadProtectedC70:async()=>{calls.push('C70_WORK_TEST');},
    loadProtectedC80:async()=>{calls.push('C80_WORK_TEST');},
    isP137EScene67ReviewRequested:()=>false,
    isP186eElectricalLabelReviewRequested:()=>exactP186e,
    isD1FCombinedWallReviewRequested:()=>false,
    isD1FShowerPhotoReviewRequested:()=>false,
    // In the ordinary CURRENT-first case these separate exact review routes
    // must be false; the test executes the real bootstrap with VM fixtures.
    isM5AR1125NumberedScene64Requested:()=>false,
    isD1FScene150ReviewRequested:()=>false,
    d1fSource156ReviewRequested:()=>false,
    d1fSource156OriginalFocusFromLink:()=>null,
    isPrivateModelReviewRequested:()=>false,m5aZ2R1125ReviewId:'r1125-review',
    getRequestedReviewCandidateId:()=>candidate?.id??null,
    loadCurrentModel:async()=>{calls.push('CURRENT');},
    importWorkTestCandidateFromFragment:async()=>false,
    loadWorkTestCatalog:async()=>{calls.push('CATALOG');},
    workTestCandidates:new Map([...(candidate?[candidate]:[]),...(start==='none'?[]:[startCandidate])]
      .map(row=>[row.id,row])),
    loadWorkTestCandidate:async(row:{id:string})=>{
      if(row.id===startCandidate.id){calls.push('START_WORK_TEST');return start==='loads';}
      calls.push('P186E_WORK_TEST');return true;
    },
    setWorkTestUploadFallback:()=>{},status:{textContent:''},canvas,
  });
  return {calls,dataset:canvas.dataset};
}

test('source bootstrap directly loads exact P186E without CURRENT dependency',async()=>{
  const result=await sourceBootstrap(true);
  expect(result.calls).toEqual(['CATALOG','P186E_WORK_TEST']);
  expect(result.dataset.workTestReviewAutoload).toBe('true');
});

// The plain viewer opens the pinned WORK_TEST model. CURRENT stays the fallback.
test('plain startup opens the pinned WORK_TEST without requesting CURRENT',async()=>{
  const result=await sourceBootstrap(false,false,false,false,false,false,false,false,false,'loads');
  expect(result.calls).toEqual(['CATALOG','START_WORK_TEST']);
  expect(result.dataset.deskStartView).toBe('start-work-test-whole-building');
  expect(result.dataset.workTestReviewAutoload).toBeUndefined();
});

test('plain startup falls back to CURRENT when the pinned WORK_TEST is missing or fails',async()=>{
  for(const [start,calls] of [
    ['none',['CATALOG','CURRENT']],['fails',['CATALOG','START_WORK_TEST','CURRENT']],
  ] as const){
    const result=await sourceBootstrap(false,false,false,false,false,false,false,false,false,start);
    expect(result.calls).toEqual(calls);
    expect(result.dataset.deskStartView).toBe('current-fallback');
    expect(result.dataset.workTestReviewAutoload).toBeUndefined();
  }
});

test('source bootstrap isolates explicit C70 direct opening from CURRENT and generic reviews',async()=>{
  const result=await sourceBootstrap(false,true);
  expect(result.calls).toEqual(['C70_WORK_TEST']);
  expect(result.dataset.workTestReviewAutoload).toBeUndefined();
});

test('source bootstrap isolates explicit C80 and never falls back to C70 or CURRENT',async()=>{
  for (const c70 of [false, true]) {
    const result=await sourceBootstrap(false,c70,true);
    expect(result.calls).toEqual(['C80_WORK_TEST']);
    expect(result.dataset.workTestReviewAutoload).toBeUndefined();
  }
});

test('source bootstrap isolates HI12 before legacy sources and CURRENT',async()=>{
  for (const c70 of [false,true]) for (const c80 of [false,true]) {
    const result=await sourceBootstrap(false,c70,c80,true);
    expect(result.calls).toEqual(['HI12_WORK_TEST']);
    expect(result.dataset.workTestReviewAutoload).toBeUndefined();
  }
});

test('source bootstrap gives HI13 precedence over HI12, C80, C70 and CURRENT',async()=>{
  for (const c70 of [false,true]) for (const c80 of [false,true]) for (const hi12 of [false,true]) {
    const result=await sourceBootstrap(false,c70,c80,hi12,true);
    expect(result.calls).toEqual(['HI13_WORK_TEST']);
    expect(result.dataset.workTestReviewAutoload).toBeUndefined();
  }
});

test('source bootstrap gives HI14 precedence over HI13, HI12, C80, C70 and CURRENT',async()=>{
  for (const c70 of [false,true]) for (const c80 of [false,true]) for (const hi12 of [false,true]) for (const hi13 of [false,true]) {
    const result=await sourceBootstrap(false,c70,c80,hi12,hi13,true);
    expect(result.calls).toEqual(['HI14_WORK_TEST']);
    expect(result.dataset.workTestReviewAutoload).toBeUndefined();
  }
});

test('HI18 bootstrap takes precedence over legacy versions and CURRENT',async()=>{
  const result=await sourceBootstrap(false,true,true,true,true,true,true);
  expect(result.calls).toEqual(['HI18_WORK_TEST']);
});

test('HI19 bootstrap takes precedence over HI18 and legacy versions',async()=>{
  const result=await sourceBootstrap(false,true,true,true,true,true,true,true);
  expect(result.calls).toEqual(['HI19_WORK_TEST']);
});

test('HI20 bootstrap takes precedence over HI19 and legacy versions',async()=>{
  const result=await sourceBootstrap(false,true,true,true,true,true,true,true,true);
  expect(result.calls).toEqual(['HI20_WORK_TEST']);
});

for (const suffix of ['?hi12=1','?review=ylisrinne-d-c80-hi12-work-test-20261029-review']) {
  test('HI12 source rejection never loads CURRENT or legacy fallback '+suffix,async({page})=>{
    let currentRequests=0,hi12Requests=0;
    await page.route('**/private-model/model.glb',route=>{
      currentRequests++;return route.fulfill({status:404,body:'CURRENT unavailable'});
    });
    await page.route('**/private-model/work-test/ylisrinne-d-c80-hi12-work-test-20261029.glb',route=>{
      hi12Requests++;return route.fulfill({status:404,body:'HI12 unavailable'});
    });
    await page.goto('/private-model/'+suffix);
    const canvas=page.locator('#private-model-canvas');
    await expect(canvas).toHaveAttribute('data-c80-preview','rejected');
    expect(currentRequests).toBe(0);expect(hi12Requests).toBe(1);
    expect(await canvas.getAttribute('data-c80-source-sha256')).toBeNull();
  });
}

for(const floor of ['d1f','d2f']){
  test('real browser exact P186E '+floor+' does not request CURRENT before its catalog',async({page})=>{
    let currentRequests=0;
    await page.route('**/private-model/model.glb',route=>{
      currentRequests++;return route.fulfill({status:404,body:'CURRENT deliberately unavailable'});
    });
    await page.route('**/private-model/work-test/catalog.json',route=>route.fulfill({
      json:{candidates:[]},
    }));
    await page.goto('/private-model/?review='+reviewId+'&floor='+floor);
    const canvas=page.locator('#private-model-canvas');
    await expect(canvas).toHaveAttribute('data-work-test-catalog','empty');
    expect(currentRequests).toBe(0);
    // A missing candidate remains unapproved. No synthetic render proof.
    expect(await canvas.getAttribute('data-work-test-review-autoload')).not.toBe('true');
  });
}

for(const suffix of ['', '?review=unrecognized-p186e-review']){
  test('real browser ordinary or unknown review retains CURRENT-first '+(suffix||'default'),async({page})=>{
    let currentRequests=0;
    await page.route('**/private-model/model.glb',route=>{
      currentRequests++;return route.fulfill({status:404,body:'CURRENT deliberately unavailable'});
    });
    await page.route('**/private-model/work-test/catalog.json',route=>route.fulfill({json:{candidates:[]}}));
    await page.goto('/private-model/'+suffix);
    await expect(page.locator('#private-model-canvas')).toHaveAttribute('data-work-test-catalog','empty');
    expect(currentRequests).toBe(1);
  });
}

