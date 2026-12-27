import SwiftUI
import Capacitor

@main
struct CapacitorApp: App {
    @UIApplicationDelegateAdaptor(AppDelegate.self) var appDelegate

    var body: some Scene {
        WindowGroup {
            // The pages stay clear of the camera and the clock, and reach down to the lower edge.
            CapacitorView()
                .ignoresSafeArea(edges: .bottom)
                .background(Color.white.ignoresSafeArea())
                .statusBarHidden(false)
                .preferredColorScheme(.light)
                .onOpenURL { url in
                    SceneDelegateProxy.shared.handle(openURL: url)
                }
                .onContinueUserActivity(NSUserActivityTypeBrowsingWeb) { activity in
                    SceneDelegateProxy.shared.handle(userActivity: activity)
                }
        }
    }
}
