#!/bin/bash
# Runs on GitHub with an emulator: shows every scene of app/demo.js, takes a picture, and writes down what the app says about it.
ID=digital.tingle.app; mkdir -p shots; : > shots/report.txt
adb shell settings put global sysui_demo_allowed 1; adb shell settings put system screen_off_timeout 1800000
bar() { adb shell am broadcast -a com.android.systemui.demo -e command enter > /dev/null; adb shell am broadcast -a com.android.systemui.demo -e command clock -e hhmm 0941 > /dev/null; adb shell am broadcast -a com.android.systemui.demo -e command battery -e level 100 -e plugged false > /dev/null; adb shell am broadcast -a com.android.systemui.demo -e command notifications -e visible false > /dev/null; }
snap() { adb exec-out screencap -p > "shots/$1.png"; }
start() { adb shell am start -n $ID/.MainActivity > /dev/null; }
{ adb shell getprop ro.build.version.release; adb shell dumpsys package com.google.android.webview | grep -m1 versionName; } | tee -a shots/report.txt

# First the app as people get it: does it start, and does it stay?
adb install -r apk/Tingle.apk > /dev/null; start; sleep 25; snap release; adb shell pidof $ID > /dev/null && echo "release runs" | tee -a shots/report.txt || echo "RELEASE STOPPED" | tee -a shots/report.txt
adb logcat -d | grep -E "FATAL|AndroidRuntime|chromium.*(Error|error)" | tail -20 > shots/log-release.txt; adb uninstall $ID > /dev/null

adb install -r apk/Demo.apk > /dev/null; start; sleep 15
report() { adb shell run-as $ID cat shared_prefs/CapacitorStorage.xml 2>/dev/null | sed 's/&quot;/"/g'; }
scene() { # name language scene
  adb shell am force-stop $ID
  adb shell "run-as $ID sh -c 'mkdir -p shared_prefs; echo \"<map><string name=\\\"scene\\\">$3.$2</string></map>\" > shared_prefs/CapacitorStorage.xml'"
  local t=$SECONDS said=""; start
  for i in $(seq 70); do sleep 1; said=$(report | grep -o '{"scene":.*}' ); [ -n "$said" ] && break; done
  echo "$1 $2 $3 $((SECONDS - t))s ${said:-NO ANSWER}" | tee -a shots/report.txt; snap "$1-$2-$3"
}
for size in "phone 1080x2400 420" "tablet 1600x2560 320"; do
  read -r name wh dpi <<< "$size"; adb shell wm size "$wh"; adb shell wm density "$dpi"; sleep 5; bar
  langs="en vi ko ja"; [ $name = tablet ] && langs="en vi"
  for lang in $langs; do for s in home map game cards sentence puzzle closet modes free growth journey city topics hear lesson gate; do scene $name $lang $s; done; done
  # The back button: from the games of a city up to the first page, and out of the app.
  if [ $name = phone ]; then scene phone vi free; for n in 1 2 3 4; do adb shell input keyevent 4; sleep 4; snap "back-$n"; done; adb shell dumpsys activity activities | grep -m1 topResumedActivity | tee -a shots/report.txt;
    # The same from a word game of a topic: to its lesson, to the menu, to the first page.
    scene phone vi hear; for n in 1 2 3; do adb shell input keyevent 4; sleep 4; snap "back-topic-$n"; done; fi
done
adb logcat -d | grep -E "FATAL|AndroidRuntime|Capacitor.*(Error|error)" | tail -40 > shots/log.txt
ls shots | wc -l
