from device import *
import hashlib
def preflight():
 src=(Q/'EVIDENCE/discovery/sources.md').read_text(encoding='utf8')
 rows=re.findall(r'^\| (.*?) \| ([0-9a-f]{64}) \|',src,re.M)
 count=sum(hashlib.sha256((Q.parent/f).read_bytes()).hexdigest()==h for f,h in rows)
 p=shell('dumpsys','package',pkg)
 keys=['versionCode=','versionName=','android.permission.CAMERA: granted','android.permission.POST_NOTIFICATIONS: granted','android.permission.RECORD_AUDIO: granted']
 prop=lambda k:shell('getprop',k).strip()
 props=dict(timestamp=now(),start='2026-12-23T00:37:01+05:30',revision=sp.check_output(['git','rev-parse','HEAD']).decode().strip(),matched=count,source_count=len(rows),device=prop('ro.product.model'),android=prop('ro.build.version.release'),sdk=prop('ro.build.version.sdk'),size=shell('wm','size').strip(),density=shell('wm','density').strip(),font_scale=shell('settings','get','system','font_scale').strip(),package=pkg,debug='DEBUGGABLE' in p,expo_launcher='expo.modules.devlauncher' in p,metadata=[a.strip().split(', flags=')[0] for a in p.splitlines() if any(a.strip().startswith(k) for k in keys)],environment='User authorized synthetic user and group administrator, read-only. Runtime API origin and account privileges not independently verified.',metro='Host port 8081 returned running, matching project root. No ADB reverse. Live JS revision unknown.',tools='Platform tools ADB, UIAutomator XML and masked screencap. Android target only.',renderer='Embedded WebView observed via Android hierarchy. No browser used.')
 pid=shell('pidof',pkg).strip()
 if pid.isdigit():
  log=adb('logcat','-d','--pid='+pid,'-t','450','-v','brief','AndroidRuntime:E','ReactNativeJS:E','*:S').decode(errors='replace')
  props['log_sample']={'fatal_signatures':log.count('FATAL EXCEPTION'),'ReactNativeJS_error_tags':log.count('E/ReactNativeJS'),'scope':'current process, bounded buffer only. No raw messages stored.'}
  props['memory_snapshot']=[a.strip() for a in shell('dumpsys','meminfo',pkg).splitlines() if 'TOTAL PSS:' in a]
 print(props)
 (ev/'logs/preflight.json').write_text(json.dumps(props,indent=2))
if __name__=='__main__':preflight()
