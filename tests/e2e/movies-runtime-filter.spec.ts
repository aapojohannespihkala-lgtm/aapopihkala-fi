import { expect,test } from '@playwright/test';
import type { Movie } from '../../src/features/movies/catalog';

test('Watchlist runtime filter includes 100 and 110 minute boundaries',async({page})=>{
  const runtimes=[90,100,101,110,111,120,null];
  const movies:Movie[]=runtimes.map((runtime,i)=>({id:'tt123450'+i,title:'Runtime '+(runtime??'Unknown'),year:2020,rating:7,runtime,type:'Movie',genres:'Drama',poster:null,status:'library'}));
  await page.route('**/current/movies/manage/api/library',route=>route.fulfill({json:{catalog:{version:1,movies},revision:'"test"',posterLookupEnabled:false}}));
  await page.route('**/current/movies/manage/api/gizmo',route=>route.fulfill({json:{catalog:{version:1,movies:[]},revision:null,posterLookupEnabled:false}}));
  await page.goto('/current/movies/manage/');
  await page.getByRole('button',{name:'Watchlist',exact:true}).click();
  const grid=page.locator('#movie-grid > li[data-id]');
  await expect(grid).toHaveCount(7);
  await page.locator('#movie-filters > summary').click();
  const runtime=page.getByRole('combobox',{name:'Maximum runtime'});
  await expect(runtime.locator('option')).toHaveText(['Any length','Up to 90 min','Up to 100 min','Up to 110 min','Up to 120 min','Up to 150 min']);
  await runtime.selectOption('100');await expect(grid).toHaveCount(2);await expect(grid.locator('a').first()).toBeVisible();
  await runtime.selectOption('110');await expect(grid).toHaveCount(4);
  await runtime.selectOption('120');await expect(grid).toHaveCount(6);
  await runtime.selectOption('');await expect(grid).toHaveCount(7);
});
