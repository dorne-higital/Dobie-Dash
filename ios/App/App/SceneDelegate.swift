import UIKit
import AppGlance
import Capacitor

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }

        window = UIWindow(windowScene: windowScene)
        // MainViewController, not a plain CAPBridgeViewController: it registers the app's
        // own plugins (Game Center, iCloud save, Sign in with Apple). With the plain one
        // they were never loaded ("plugin is not implemented on ios").
        window?.rootViewController = MainViewController()
        window?.makeKeyAndVisible()

        SceneDelegateProxy.shared.scene(scene, willConnectTo: session, options: connectionOptions)
    }

    // AppGlance sessions ("active right now", retention): the app is one scene.
    func sceneDidBecomeActive(_ scene: UIScene) {
        AppGlance.setActive(true)
    }

    func sceneWillResignActive(_ scene: UIScene) {
        AppGlance.setActive(false)
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        SceneDelegateProxy.shared.scene(scene, openURLContexts: URLContexts)
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        SceneDelegateProxy.shared.scene(scene, continue: userActivity)
    }
}
