from device import *
def tap(nodes,label):
 guard()
 n=next(a for a in nodes if a['label']==label and a['clickable'] and a['enabled'])
 x,y,u,v=n['bounds'];x,y=(x+u)//2,(y+v)//2
 shell('input','tap',str(x),str(y));time.sleep(.8)
 return label+' '+str(x)+','+str(y)
def checkback(prefix,label):
 ns=capture(prefix+'00','Target Home baseline')
 assert any(n['label']=='Chat' for n in ns)
 ns=capture(prefix+'01',tap(ns,label))
 assert any(n['label']==('Settings' if label=='Open settings' else 'Communities') for n in ns)
 guard();shell('input','keyevent','4');time.sleep(1)
 act=next((s for s in shell('dumpsys','activity','activities').splitlines() if 'topResumedActivity' in s),'')
 state='app' if pkg+'/' in act else ('launcher' if 'launcher' in act.lower() else 'other')
 log={'action':'adb shell input keyevent 4','time':now(),'after_1s':state}
 print(log,flush=True)
 if state=='launcher':
  output=shell('am','start','-W','-n',pkg+'/.MainActivity')
  log['return']=[x for x in output.splitlines() if x.startswith(('Status:','TotalTime:','WaitTime:','LaunchState:'))]
  time.sleep(2)
 (ev/'logs'/(prefix+'back.json')).write_text(json.dumps(log))
 capture(prefix+'02','Inspect after Back and conditional warm recovery')
def query():
 ns=capture('Q00','Chat')
 ns=capture('Q01',tap(ns,'Search conversations'))
 assert any(n['role']=='EditText' and n['focused'] for n in ns)
 for name,data in [('Q02','%s%s'),('Q03','QAvoid846521')]:
  guard();shell('input','text',data);time.sleep(.5)
  ns=capture(name,'Local search '+data)
 guard();shell('input','keyevent','KEYCODE_MOVE_END');shell('input','keycombination','113','29');shell('input','keyevent','67')
 time.sleep(.6);ns=capture('Q04','Clear local query with Ctrl+A Delete')
 capture('Q05',tap(ns,'Search conversations'))
if __name__=='__main__':
 if sys.argv[1]=='query':query()
 else:checkback(*sys.argv[1:])
