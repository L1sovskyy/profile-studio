#![windows_subsystem = "windows"]
use tao::{
    dpi::LogicalSize,
    event::{Event, WindowEvent},
    event_loop::{ControlFlow, EventLoop},
    window::WindowBuilder,
};
use wry::{http::Response, WebContext, WebViewBuilder};
fn main() -> wry::Result<()> {
    let events = EventLoop::new();
    let window = WindowBuilder::new()
        .with_title("Profile Studio")
        .with_inner_size(LogicalSize::new(1330., 870.))
        .with_min_inner_size(LogicalSize::new(860., 600.))
        .build(&events)
        .unwrap();
    let smoke = std::env::args().any(|a| a == "--smoke");
    let mut dir =
        std::path::PathBuf::from(std::env::var_os("LOCALAPPDATA").unwrap()).join("Profile Studio");
    if smoke {
        dir = dir.join(if std::env::args().any(|a| a=="--brands") {"TestBrands"} else {"Test"})
    }
    let mut context = WebContext::new(Some(dir));
    let mut builder = WebViewBuilder::new_with_web_context(&mut context)
        .with_custom_protocol("studio".into(), |_, _| {
            Response::builder()
                .header("Content-Type", "text/html; charset=utf-8")
                .body(std::borrow::Cow::Borrowed(
                    &include_bytes!("../dist/index.html")[..],
                ))
                .unwrap()
        })
        .with_url("studio://localhost");
    if smoke {
        builder=builder.with_download_started_handler(|_,path|{*path=std::env::temp_dir().join(format!("ProfileStudio-{}.zip",std::process::id())); true}).with_download_completed_handler(|_,_,ok|std::process::exit(if ok{0}else{3})).with_initialization_script(r#"window.addEventListener('load',async()=>{
 try {
 document.querySelector('nav button:last-child').click()
 if(window.checkBrandOnly)return; const img=document.querySelector('.avatar img')
 await img.decode()
 if(!document.querySelector('.YouTube')||!img.naturalWidth)throw Error()
 const q=s=>document.querySelector(s)
 q('#parts button:last-child').click()
 const dt=new DataTransfer()
 dt.items.add(new File([Uint8Array.from(atob('R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=='),c=>c.charCodeAt(0))],'one.gif',{type:'image/gif'}))
 q('#file').files=dt.files
 q('#file').dispatchEvent(new Event('change'))
 const wait=async ready=>{for(let i=0;i<80;i++){if(ready())return;await new Promise(r=>setTimeout(r,80))}throw Error()}
 await wait(()=>img.naturalWidth===1)
 q('#editgif').click()
 q('#dup').click()
 q('#apply').click()
 await wait(()=>!q('#restore').hidden)
 document.querySelector('#save').click()
 for(let n=0;n<80;n++){
 await new Promise(r=>setTimeout(r,100))
 if(document.querySelector('output').textContent.includes('сохранена')){document.querySelector('#zip').click();return}
 }
 }catch{}
 window.ipc.postMessage('fail')
 })"#).with_ipc_handler(|req|std::process::exit(if req.body()=="ok"{0}else{2}));
    }
    if smoke && std::env::args().any(|a| a=="--brands"){
        builder=builder.with_initialization_script(r#"window.checkBrandOnly=true;window.addEventListener('load',async()=>{
        try{
        const q=s=>document.querySelector(s)
        if(!q('#webFonts').checked)q('#webFonts').click()
        for(const i of [3,4,5]){
          q('nav button:nth-child('+i+')').click()
          await window.brandReady
          if(i===4 ? document.querySelectorAll('#mock .tgAsset').length<8 : !q('#mock.hasBrand'))throw Error()
        }
        q('nav button:nth-child(4)').click()
        q('#devices button:last-child').click()
        await window.brandReady
        if(document.querySelectorAll('.androidAsset').length!==5)throw Error()
        window.ipc.postMessage('ok')
        }catch{window.ipc.postMessage('fail')}
        })"#);
    }
    let _webview = builder.build(&window)?;
    events.run(move |event, _, flow| {
        *flow = ControlFlow::Wait;
        if let Event::WindowEvent {
            event: WindowEvent::CloseRequested,
            ..
        } = event
        {
            *flow = ControlFlow::Exit;
        }
    });
}
