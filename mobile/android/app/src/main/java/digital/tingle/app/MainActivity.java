package digital.tingle.app;

import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(TinglePlugin.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        // app.js knows which window is open, so it decides what "back" means.
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (getBridge() == null) finish();
                else getBridge().triggerDocumentJSEvent("backbutton");
            }
        });
    }
}
