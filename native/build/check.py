from pathlib import Path
import subprocess,tempfile,json
root=Path(__file__).resolve().parent; results=[]
with tempfile.TemporaryDirectory() as d:
 for std in ['c++17','c++20']:
  for file in ['main','score']:
   subprocess.run(['c++','-std='+std,'-Wall','-Wextra','-Werror','-c',str(root/(file+'.cpp')),'-o',d+'/'+file+'.o'],check=True)
  missing=subprocess.run(['c++',d+'/main.o','-o',d+'/missing'],capture_output=True,text=True)
  assert missing.returncode!=0
  subprocess.run(['c++',d+'/main.o',d+'/score.o','-o',d+'/working'],check=True)
  subprocess.run([d+'/working'],check=True)
  results.append({'standard':std,'separate_compilation':True,'missing_definition_rejected':True,'linked_program_passed':True})
(root.parent.parent/'project/build-native-results.json').write_text(json.dumps(results,indent=2))
print('Separate compilation, expected link failure and repaired link passed in both modes.')
