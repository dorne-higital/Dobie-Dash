import AppGlance
import Capacitor

// AppGlance bridge: the game and Store live in the web view, so their track calls come
// through here. JS side: services/native/appglance.ts. Configured in AppDelegate,
// sessions from SceneDelegate. Separate from Firebase Analytics (logic/events.ts).
@objc(AppGlancePlugin)
public class AppGlancePlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "AppGlancePlugin"
    public let jsName = "AppGlance"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "track", returnType: CAPPluginReturnNone)
    ]

    @objc func track(_ call: CAPPluginCall) {
        guard let name = call.getString("name"), !name.isEmpty else { return }
        var metadata: [String: String] = [:]
        for (key, value) in call.getObject("metadata") ?? [:] {
            metadata[key] = "\(value)"
        }
        AppGlance.track(name, metadata: metadata.isEmpty ? nil : metadata)
    }
}
