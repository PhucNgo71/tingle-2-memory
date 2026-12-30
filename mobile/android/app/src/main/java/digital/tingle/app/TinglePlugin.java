package digital.tingle.app;

import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/** What the pages miss in an Android app: the voice of the device, and a way to leave. app.js uses it. */
@CapacitorPlugin(name = "Tingle")
public class TinglePlugin extends Plugin {

    private TextToSpeech voice;
    private volatile boolean ready;
    private volatile boolean english;
    private final Map<String, PluginCall> calls = new ConcurrentHashMap<>();

    @Override
    public void load() {
        voice = new TextToSpeech(getContext(), (status) -> {
            if (status == TextToSpeech.SUCCESS) {
                english = voice.setLanguage(Locale.US) >= TextToSpeech.LANG_AVAILABLE;
                voice.setOnUtteranceProgressListener(new Listener());
            }
            ready = true;
        });
    }

    /** ready: the device has answered. english: it can speak English. */
    @PluginMethod
    public void voice(PluginCall call) {
        call.resolve(new JSObject().put("ready", ready).put("english", english));
    }

    /** Says a text. Answers {at} for every word as it is said, on devices that tell, and {done} at the end. */
    @PluginMethod(returnType = PluginMethod.RETURN_CALLBACK)
    public void speak(PluginCall call) {
        String text = call.getString("text", ""), id = call.getCallbackId();
        call.setKeepAlive(true);
        calls.put(id, call);
        voice.setSpeechRate(call.getFloat("rate", 1f));
        if (!english || voice.speak(text, TextToSpeech.QUEUE_FLUSH, new Bundle(), id) != TextToSpeech.SUCCESS) done(id);
    }

    @PluginMethod
    public void hush(PluginCall call) {
        voice.stop();
        call.resolve();
    }

    @PluginMethod
    public void leave(PluginCall call) {
        call.resolve();
        getActivity().moveTaskToBack(true);
    }

    @Override
    protected void handleOnPause() {
        voice.stop();
    }

    @Override
    protected void handleOnDestroy() {
        voice.shutdown();
    }

    private void done(String id) {
        PluginCall call = calls.remove(id);
        if (call == null) return;
        call.setKeepAlive(false);
        call.resolve(new JSObject().put("done", true));
    }

    private class Listener extends UtteranceProgressListener {

        @Override
        public void onStart(String id) {}

        @Override
        public void onRangeStart(String id, int start, int end, int frame) {
            PluginCall call = calls.get(id);
            if (call != null) call.resolve(new JSObject().put("at", start));
        }

        @Override
        public void onDone(String id) {
            done(id);
        }

        @Override
        public void onStop(String id, boolean interrupted) {
            done(id);
        }

        @Override
        public void onError(String id) {
            done(id);
        }
    }
}
