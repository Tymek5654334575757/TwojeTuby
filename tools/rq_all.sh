cd /home/claude/twojetuby
B="--browser-executable=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome --concurrency=2 --log=error"
run(){ e=$1; d=$2; shift 2; for x in "$@"; do set -- $x; [ -f out/$d/$2.mp4 ] && continue
  npx remotion render src/$e.ts $1 out/$d/$2.mp4 $B > /tmp/rqa_$d_$2.log 2>&1 && echo "done $d $2 $(date +%H:%M)" >> /tmp/rq_all.txt || echo "FAIL $d $2" >> /tmp/rq_all.txt; done; }
run zdania zdania "ZHak hak" "Z1 c1" "Z2 c2" "ZZ z" "Z3 c3" "Z4 c4" "Z5 c5" "ZFinal fin"
python3 tools/mix_auto.py zdania film > /tmp/mix_z.log 2>&1; echo "mixed zdania film" >> /tmp/rq_all.txt
run lego lego "LHak hak" "L1 c1" "L2 c2" "L3 c3" "L4 c4" "LZ z" "L5 c5" "L6 c6" "L7 c7" "LFinal fin"
python3 tools/mix_auto.py lego film > /tmp/mix_l.log 2>&1; echo "mixed lego film" >> /tmp/rq_all.txt
run zdania zdania "Z1S s1v" "Z2S s2v" "Z3S s3v" "Z4S s4v" "Z5S s5v"
python3 tools/mix_auto.py zdania shorts > /tmp/mix_zs.log 2>&1; echo "mixed zdania shorts" >> /tmp/rq_all.txt
run lego lego "L1S s1v" "L3S s2v" "L5S s3v" "L6S s4v" "L7S s5v"
python3 tools/mix_auto.py lego shorts > /tmp/mix_ls.log 2>&1; echo "mixed lego shorts" >> /tmp/rq_all.txt
echo ALLDONE >> /tmp/rq_all.txt
