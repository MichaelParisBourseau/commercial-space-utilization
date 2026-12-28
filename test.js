const {test}=require('node:test');const assert=require('node:assert/strict');const L=require('./logic.js');
test('sample requires 8.5 unit-hours and conflicts for 30 minutes at 2 units',()=>{const r=L.calculate(L.sample,'Prep station',2);assert.equal(r.requested,8.5);assert.equal(r.available,24);assert.equal(r.conflictMinutes,30);assert.equal(r.peak,3);});
test('adding capacity resolves conflict',()=>{assert.equal(L.calculate(L.sample,'Prep station',3).conflictMinutes,0);});
test('adjacent bookings do not overlap',()=>{const a={id:'A',operator:'A',resource:'Oven',start:'08:00',end:'09:00',units:1};const b={...a,id:'B',operator:'B',start:'09:00',end:'10:00'};assert.equal(L.calculate([a,b],'Oven',1).conflictMinutes,0);});
test('zero requests and invalid capacity',()=>{assert.equal(L.calculate([],'Oven',1).utilization,0);assert.throws(()=>L.calculate([],'Oven',0));});
test('rejects bookings beyond operating window',()=>{assert.equal(L.valid({...L.sample[0],start:'05:30'}),false);});
