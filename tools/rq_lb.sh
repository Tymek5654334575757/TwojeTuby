cd /home/claude/twojetuby; Q=/tmp/rq_lb.txt; rm -f $Q
B="--browser-executable=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome --concurrency=2 --log=error"
run(){ for x in "$@"; do set -- $x; [ -f out/lubie/$2.mp4 ] && continue
  npx remotion render src/lubie.ts $1 out/lubie/$2.mp4 $B > /tmp/rqb_$2.log 2>&1 && echo "done $2 $(date +%H:%M)" >> $Q || echo "FAIL $2" >> $Q; done; }
run "BHak hak" "B1 c1" "B2 c2" "BZ z" "B3 c3" "B4 c4" "B5 c5" "BFinal fin"
python3 tools/mix_auto.py lubie film > /tmp/mix_b.log 2>&1; echo "mixed film" >> $Q
run "B1S s1v" "B2S s2v" "B3S s3v" "B4S s4v" "B5S s5v"
python3 tools/mix_auto.py lubie shorts > /tmp/mix_bs.log 2>&1; echo "mixed shorts" >> $Q
echo ALLDONE >> $Q
