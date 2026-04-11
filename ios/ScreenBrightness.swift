import UIKit
import Foundation

@objc(ScreenBrightness)
class ScreenBrightness: NSObject {

  @objc
  static func requiresMainQueueSetup() -> Bool {
    return true
  }

  @objc
  func setBrightness(_ brightness: NSNumber) {
    DispatchQueue.main.async {
      UIScreen.main.brightness = CGFloat(truncating: brightness)
    }
  }

  @objc
  func getBrightness(_ resolve: RCTPromiseResolveBlock, reject: RCTPromiseRejectBlock) {
    var currentBrightness: CGFloat = 0
    if Thread.isMainThread {
      currentBrightness = UIScreen.main.brightness
    } else {
      DispatchQueue.main.sync {
        currentBrightness = UIScreen.main.brightness
      }
    }
    resolve(currentBrightness)
  }

  @objc
  func resetBrightness() {
    DispatchQueue.main.async {
      UIScreen.main.brightness = 0.5
    }
  }
}
