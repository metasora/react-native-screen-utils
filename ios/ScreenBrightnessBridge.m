#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(ScreenBrightness, NSObject)

RCT_EXTERN_METHOD(setBrightness : (NSNumber *)brightness)

RCT_EXTERN_METHOD(resetBrightness)

RCT_EXTERN_METHOD(getBrightness : (RCTPromiseResolveBlock)resolve reject : (RCTPromiseRejectBlock)reject)

@end
