const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
function app(options={}){
  const elements=new Map(),classes=new Set(['auth-gated']),requests=[],switches=[];let account='guest',onAuth;
  const element=selector=>{
    if(elements.has(selector))return elements.get(selector);
    const el={open:false,value:'',innerHTML:'',textContent:'',disabled:false,events:{},classList:{toggle(){}},addEventListener(name,fn){this.events[name]=fn;},setAttribute(){},querySelectorAll:()=>[],showModal(){this.open=true;},close(){this.open=false;this.events.close?.();}};
    elements.set(selector,el);return el;
  };
  const query={select(){return this;},eq(){return this;},order(){return this;},range:async()=>({data:[],error:null})};
  const auth={
    signInWithOAuth:async args=>{requests.push({kind:'google',...args});return options.oauthResult||{data:{url:'https://accounts.google.com/'},error:null};},
    onAuthStateChange:fn=>{onAuth=fn;},
    signUp:async(args)=>{requests.push({kind:'signup',...args});if(options.signupSession)onAuth('SIGNED_IN',options.signupSession);return {data:{user:options.emptySignup?null:(options.signupUser||options.signupSession?.user||{id:'new-user',identities:[{provider:'email'}]}),session:options.signupSession||null},error:options.signupError||null};},
    resend:async(args)=>{requests.push({kind:'resend',...args});return {error:options.resendError||null};},
    signOut:async()=>{onAuth('SIGNED_OUT',null);return {error:null};},
    signInWithPassword:async()=>options.loginResult||({data:{session:null},error:{code:'email_not_confirmed'}}),
    resetPasswordForEmail:async(email,opts)=>{requests.push({email,...opts});return {error:null};}
  };
  const context={console,URL,URLSearchParams,fetch:async()=>{if(options.settingsFailure)throw Error('network');return {ok:true,json:async()=>({external:{google:options.googleEnabled===true}})};},navigator:{onLine:true},location:{href:options.href||'https://example.com/pijarumi/?source=installed'},setTimeout,clearTimeout,queueMicrotask,document:{body:{classList:{contains:c=>classes.has(c),toggle:(c,on)=>on?classes.add(c):classes.delete(c)}},querySelector:element,querySelectorAll:()=>[]},window:{PIJARUMI_CONFIG:{supabaseUrl:'https://test.supabase.co',supabasePublishableKey:'public-test-key'},PijarumiSupabase:options.noSDK?null:{createClient:()=>{if(options.initError)throw Error('SDK unavailable');return {auth,from:()=>query};}},pijarumi:{getAccount:()=>account,switchAccount:(id,carry)=>{switches.push({id,carry});account=id;},getLedger:()=>({events:[]}),mergeCloud(){},notify(){}},addEventListener(){}}};
  const storage=options.storage||new Map();context.sessionStorage={getItem:key=>storage.get(key)||null,setItem:(key,value)=>storage.set(key,value),removeItem:key=>storage.delete(key)};if(options.clock)context.Date={now:options.clock};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../auth.js'),'utf8'),context);
  return {element,requests,storage,switches,context,gated:()=>classes.has('auth-gated'),emit:async(event,session)=>{onAuth(event,session);await new Promise(resolve=>setTimeout(resolve,10));}};
}
test('logged-out visitors see login first and cannot dismiss it with Escape',()=>{
  const a=app();assert.equal(a.gated(),true);assert.equal(a.element('#auth-dialog').open,true);
  assert.match(a.element('#auth-content').innerHTML,/Masuk ke Pijarumi/);
  let prevented=false;a.element('#auth-dialog').events.cancel({preventDefault:()=>{prevented=true;}});assert.equal(prevented,true);
});
test('welcome appears on verified sign-in, can be skipped, and does not replay on refresh',async()=>{
  const a=app();const session={user:{id:'learner',email:'learner@example.com',email_confirmed_at:'2026-11-28T00:00:00Z'}};
  await a.emit('SIGNED_IN',session);assert.equal(a.element('#welcome-dialog').open,true);
  a.element('#welcome-continue').events.click();assert.equal(a.element('#welcome-dialog').open,false);
  await a.emit('TOKEN_REFRESHED',session);assert.equal(a.element('#welcome-dialog').open,false);
  await a.emit('SIGNED_OUT',null);assert.equal(a.gated(),true);assert.equal(a.element('#welcome-dialog').open,false);
});
test('a restored session opens learning; signing out returns to login',async()=>{
  const a=app();await a.emit('INITIAL_SESSION',{user:{id:'learner',email:'learner@example.com',email_confirmed_at:'2026-11-28T00:00:00Z'}});
  assert.equal(a.gated(),false);assert.equal(a.element('#auth-dialog').open,false);
  await a.emit('SIGNED_OUT',null);assert.equal(a.gated(),true);assert.equal(a.element('#auth-dialog').open,true);
  assert.match(a.element('#auth-content').innerHTML,/Masuk ke Pijarumi/);
});
test('password recovery shows the password form instead of the learning dashboard',async()=>{
  const a=app();await a.emit('PASSWORD_RECOVERY',{user:{id:'learner',email:'learner@example.com',email_confirmed_at:'2026-11-28T00:00:00Z'}});
  assert.equal(a.gated(),true);assert.equal(a.element('#auth-dialog').open,true);
  assert.match(a.element('#auth-content').innerHTML,/Buat kata sandi baru/);
});
test('unverified sessions remain on verification instead of opening lessons',async()=>{
  const a=app();await a.emit('SIGNED_IN',{user:{id:'unverified',email:'learner@gmail.com',email_confirmed_at:null}});
  assert.equal(a.gated(),true);assert.match(a.element('#auth-content').innerHTML,/Verifikasi emailmu dulu/);
  assert.match(a.element('#auth-content').innerHTML,/learner@gmail.com/);
});
test('signup shows email verification even if an auth session is unexpectedly returned',async()=>{
  for(const signupSession of [null,{user:{id:'new-user',email:'new@gmail.com',email_confirmed_at:'2026-11-28T00:00:00Z'}}]){
    const a=app({signupSession});a.element('#switch-auth').events.click();
    a.element('#auth-email').value='new@gmail.com';a.element('#auth-password').value='test-password';
    await a.element('#auth-form').events.submit({preventDefault(){}});
    await new Promise(resolve=>setTimeout(resolve,10));
    assert.equal(a.gated(),true);assert.match(a.element('#auth-content').innerHTML,/Verifikasi emailmu dulu/);
    assert.match(a.element('#auth-content').innerHTML,/Kirim ulang email verifikasi/);
  }
});
test('unconfirmed login explains verification and forgot-password sends the correct redirect',async()=>{
  const a=app();a.element('#auth-email').value='new@gmail.com';a.element('#auth-password').value='test-password';
  await a.element('#auth-form').events.submit({preventDefault(){}});
  assert.equal(a.gated(),true);assert.match(a.element('#auth-content').innerHTML,/Verifikasi emailmu dulu/);
  a.element('#verification-login').events.click();a.element('#forgot-password').events.click();
  assert.match(a.element('#auth-content').innerHTML,/Kirim tautan pemulihan/);
  assert.doesNotMatch(a.element('#auth-content').innerHTML,/id="auth-password"/);
  a.element('#auth-email').value='new@gmail.com';await a.element('#auth-form').events.submit({preventDefault(){}});
  assert.equal(a.requests[0].email,'new@gmail.com');assert.equal(a.requests[0].redirectTo,'https://example.com/pijarumi/');
  assert.match(a.element('#auth-message').textContent,/tautan pemulihan/);assert.equal(a.gated(),true);
});


test('signup sends a verification redirect and protects resend with a real cooldown',async()=>{
  let now=100000;const a=app({clock:()=>now});a.element('#switch-auth').events.click();
  a.element('#auth-email').value=' learner@gmail.com ';a.element('#auth-password').value='test-password';await a.element('#auth-form').events.submit({preventDefault(){}});
  const signup=a.requests.find(r=>r.kind==='signup');assert.equal(signup.email,'learner@gmail.com');assert.equal(signup.options.emailRedirectTo,'https://example.com/pijarumi/');assert.equal(a.gated(),true);
  assert.match(a.element('#auth-content').innerHTML,/https:\/\/mail.google.com\//);assert.equal(a.element('#resend-verification').disabled,true);assert.match(a.element('#resend-verification').textContent,/60 detik/);
  await a.element('#resend-verification').events.click();assert.equal(a.requests.filter(r=>r.kind==='resend').length,0);
  now+=61000;await a.element('#resend-verification').events.click();const resend=a.requests.find(r=>r.kind==='resend');assert.equal(resend.type,'signup');assert.equal(resend.email,'learner@gmail.com');assert.equal(resend.options.emailRedirectTo,'https://example.com/pijarumi/');assert.equal(a.element('#resend-verification').disabled,true);
  a.element('#verification-login').events.click();assert.equal(a.element('#auth-email').value,'learner@gmail.com');assert.equal(a.storage.size,0);
});
test('refresh can restore pending verification without granting access and verified sign-in clears it',async()=>{
  const storage=new Map([['pijarumi-pending-verification-v1',JSON.stringify({email:'new@gmail.com',createdAt:100000,resendAfter:160000})]]);
  const a=app({storage,clock:()=>110000});assert.equal(a.gated(),true);assert.match(a.element('#auth-content').innerHTML,/new@gmail.com/);assert.match(a.element('#resend-verification').textContent,/50 detik/);
  await a.emit('INITIAL_SESSION',{user:{id:'verified',email:'new@gmail.com',email_confirmed_at:'2026-11-28T00:00:00Z'}});assert.equal(a.gated(),false);assert.equal(storage.size,0);
});
test('expired pending verification is discarded and correcting email preserves the address for editing',async()=>{
  const storage=new Map([['pijarumi-pending-verification-v1',JSON.stringify({email:'old@gmail.com',createdAt:1,resendAfter:2})]]);
  const a=app({storage,clock:()=>2000000});assert.match(a.element('#auth-content').innerHTML,/Masuk ke Pijarumi/);assert.equal(storage.size,0);
  await a.emit('SIGNED_IN',{user:{id:'unverified',email:'typo@gmail.com',email_confirmed_at:null}});a.element('#change-email').events.click();assert.equal(a.element('#auth-email').value,'typo@gmail.com');assert.match(a.element('#auth-content').innerHTML,/Daftar & kirim verifikasi/);assert.equal(a.gated(),true);
});

test('duplicate signup never claims that another verification email was sent and keeps access gated',async()=>{
 for(const options of [{signupUser:{identities:[]}},{signupError:{code:'user_already_exists'}},{signupError:{code:'email_exists'}}]){
  const a=app(options);a.element('#switch-auth').events.click();a.element('#auth-email').value='existing@gmail.com';a.element('#auth-password').value='test-password';await a.element('#auth-form').events.submit({preventDefault(){}});
  assert.match(a.element('#auth-content').innerHTML,/Masuk ke Pijarumi/);assert.doesNotMatch(a.element('#auth-content').innerHTML,/Verifikasi emailmu dulu/);assert.match(a.element('#auth-message').textContent,/tidak membuat akun baru/);assert.equal(a.element('#auth-email').value,'existing@gmail.com');assert.equal(a.element('#auth-password').value,'');assert.equal(a.storage.size,0);assert.equal(a.gated(),true);assert.equal(a.requests.filter(r=>r.kind==='resend').length,0);
 }
});
test('a real new email identity still requires confirmation and stores only pending verification',async()=>{
 const a=app({signupUser:{id:'new',identities:[{provider:'email'}]}});a.element('#switch-auth').events.click();a.element('#auth-email').value='new@gmail.com';a.element('#auth-password').value='test-password';await a.element('#auth-form').events.submit({preventDefault(){}});
 assert.match(a.element('#auth-content').innerHTML,/Verifikasi emailmu dulu/);assert.equal(a.gated(),true);assert.equal(a.storage.size,1);assert.doesNotMatch([...a.storage.values()].join(''),/test-password/);
});
test('mail rate limits and server failures are visible without claiming successful signup',async()=>{
 for(const [error,expected] of [[{code:'over_email_send_rate_limit',status:429},/Batas pengiriman email/],[{status:500,code:'unexpected_failure'},/gagal memproses/],[{code:'email_address_not_authorized'},/belum mengizinkan/]]){
  const a=app({signupError:error});a.element('#switch-auth').events.click();a.element('#auth-email').value='new@gmail.com';a.element('#auth-password').value='test-password';await a.element('#auth-form').events.submit({preventDefault(){}});
  assert.match(a.element('#auth-message').textContent,expected);assert.doesNotMatch(a.element('#auth-content').innerHTML,/Verifikasi emailmu dulu/);assert.equal(a.storage.size,0);assert.equal(a.gated(),true);
 }
});
test('verification recovery preserves email and never automatically sends a password reset',async()=>{
 const a=app();await a.emit('SIGNED_IN',{user:{id:'pending',email:'new@gmail.com',email_confirmed_at:null}});a.element('#verification-forgot-password').events.click();assert.match(a.element('#auth-content').innerHTML,/Kirim tautan pemulihan/);assert.equal(a.element('#auth-email').value,'new@gmail.com');assert.equal(a.requests.length,0);assert.equal(a.storage.size,0);assert.equal(a.gated(),true);
});

test('missing and failed cloud initialization keeps a visible disabled login gate',()=>{
 for(const options of [{noSDK:true},{initError:true}]){const a=app(options);assert.equal(a.gated(),true);assert.equal(a.element('#auth-dialog').open,true);assert.equal(a.element('#auth-submit').disabled,true);assert.match(a.element('#auth-message').textContent,/belum tersedia/);}
});

test('empty signup responses never announce a successful email request',async()=>{
 const a=app({emptySignup:true});a.element('#switch-auth').events.click();a.element('#auth-email').value='a@gmail.com';a.element('#auth-password').value='test-password';await a.element('#auth-form').events.submit({preventDefault(){}});
 assert.equal(a.storage.size,0);assert.equal(a.gated(),true);assert.match(a.element('#auth-message').textContent,/gagal memproses/);assert.doesNotMatch(a.element('#auth-content').innerHTML,/Verifikasi emailmu dulu/);
});

test('repeat password reset submissions send only one request per minute',async()=>{
 let now=100000;const a=app({clock:()=>now});a.element('#forgot-password').events.click();a.element('#auth-email').value='a@gmail.com';
 const submit=()=>a.element('#auth-form').events.submit({preventDefault(){}});await submit();await submit();assert.equal(a.requests.length,1);assert.match(a.element('#auth-message').textContent,/satu menit/);now+=61000;await submit();assert.equal(a.requests.length,2);
});

test('rate-limited verification requests start a cooldown instead of hammering the provider',async()=>{
 let now=100000;const a=app({clock:()=>now,resendError:{code:'over_email_send_rate_limit',status:429}});a.element('#switch-auth').events.click();a.element('#auth-email').value='a@gmail.com';a.element('#auth-password').value='test-password';await a.element('#auth-form').events.submit({preventDefault(){}});now+=61000;
 await a.element('#resend-verification').events.click();await a.element('#resend-verification').events.click();assert.equal(a.requests.filter(r=>r.kind==='resend').length,1);assert.equal(a.element('#resend-verification').disabled,true);assert.match(a.element('#auth-message').textContent,/Tunggu|Batas/);a.element('#verification-login').events.click();
});

test('expired account links display a useful recovery action without opening learning',()=>{
 for(const href of ['https://example.com/#error=access_denied&error_code=otp_expired','https://example.com/?error=access_denied&error_description=private']){
 const a=app({href});assert.equal(a.gated(),true);assert.match(a.element('#auth-message').textContent,/kedaluwarsa/);assert.doesNotMatch(a.element('#auth-message').textContent,/private/);
 }
});

test('entry selector defaults to student and teacher selection persists without granting account access',()=>{
 const a=app();assert.equal(a.context.window.pijarumiAuth.getEntryRole(),'student');a.element('#auth-email').value='teacher@example.com';a.element('#auth-teacher').events.click();
 assert.equal(a.context.window.pijarumiAuth.getEntryRole(),'teacher');assert.equal(a.element('#auth-email').value,'teacher@example.com');assert.match(a.element('#auth-content').innerHTML,/Akses guru harus diaktifkan/);assert.equal(a.gated(),true);assert.equal(a.context.window.pijarumiAuth.getUser(),null);
 const restored=app({storage:a.storage});assert.equal(restored.context.window.pijarumiAuth.getEntryRole(),'teacher');assert.equal(restored.gated(),true);
});
test('Google action uses the chosen workspace and only profile identity scopes',async()=>{
 const a=app({googleEnabled:true});a.element('#auth-teacher').events.click();a.element('#auth-password').value='never-store-this';a.element('#import-guest').checked=true;await a.element('#google-signin').events.click();
 const request=a.requests.find(r=>r.kind==='google');assert.equal(request.provider,'google');assert.equal(request.options.redirectTo,'https://example.com/pijarumi/');assert.equal(request.options.scopes,'openid email profile');assert.equal(request.options.queryParams.prompt,'select_account');assert.equal(a.element('#auth-password').value,'');assert.equal(a.gated(),true);assert.doesNotMatch([...a.storage.values()].join(''),/never-store-this/);
});
test('disabled Google provider leaves email login available without a broken redirect',async()=>{
 const a=app();await a.element('#google-signin').events.click();assert.equal(a.requests.length,0);assert.match(a.element('#auth-message').textContent,/Google belum diaktifkan/);assert.equal(a.element('#auth-submit').disabled,false);assert.equal(a.element('#google-signin').disabled,false);assert.equal(a.gated(),true);
});
test('offline and failed Google checks do not create a session or leave the form busy',async()=>{
 for(const settingsFailure of [true,false]){const a=app({settingsFailure,googleEnabled:true});if(!settingsFailure)a.context.navigator.onLine=false;await a.element('#google-signin').events.click();assert.equal(a.requests.length,0);assert.equal(a.gated(),true);assert.equal(a.element('#auth-submit').disabled,false);}
});
test('OAuth errors clear pending import intent and preserve email login',async()=>{
 const a=app({googleEnabled:true,oauthResult:{error:{code:'provider_disabled'}}});await a.element('#google-signin').events.click();assert.equal(a.storage.has('pijarumi-google-intent-v1'),false);assert.equal(a.element('#auth-submit').disabled,false);assert.equal(a.gated(),true);
});
test('verified teacher entry routes to the teacher workspace and refresh does not steal navigation',async()=>{
 const a=app();a.element('#auth-teacher').events.click();const session={user:{id:'teacher',email_confirmed_at:'2026-12-29'}};await a.emit('SIGNED_IN',session);assert.equal(a.context.location.hash,'admin');a.context.location.hash='#materi';await a.emit('TOKEN_REFRESHED',session);assert.equal(a.context.location.hash,'#materi');a.element('#welcome-continue').events.click();
});
test('Google callback consumes workspace intent only once and never accepts expired intent',async()=>{
 for(const expired of [false,true]){
  const storage=new Map([['pijarumi-google-intent-v1',JSON.stringify({role:'teacher',carryGuest:true,createdAt:expired?1:Date.now()})]]);const a=app({storage});await a.emit('INITIAL_SESSION',{user:{id:'google-user',email_confirmed_at:'2026-12-29',app_metadata:{providers:['google']}}});assert.equal(storage.has('pijarumi-google-intent-v1'),false);assert.equal(a.context.window.pijarumiAuth.getEntryRole(),expired?'student':'teacher');assert.equal(a.switches[0].carry,!expired);assert.equal(a.gated(),false);
 }
});

test('cancelled Google callbacks clear intent and offer a retry without granting access',()=>{
 const storage=new Map([['pijarumi-google-intent-v1',JSON.stringify({createdAt:Date.now(),role:'teacher',carryGuest:true})]]);const a=app({storage,href:'https://example.com/#error=access_denied'});assert.equal(a.gated(),true);assert.match(a.element('#auth-message').textContent,/Google dibatalkan/);assert.equal(storage.has('pijarumi-google-intent-v1'),false);
});
test('student entry leaves a stale teacher URL without opening teacher controls',async()=>{
 const a=app({href:'https://example.com/#admin'});a.context.location.hash='#admin';await a.emit('SIGNED_IN',{user:{id:'student',email_confirmed_at:'2026-12-29'}});assert.equal(a.context.location.hash,'belajar');a.element('#welcome-continue').events.click();
});
