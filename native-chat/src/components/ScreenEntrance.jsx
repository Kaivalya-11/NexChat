import React, { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Easing } from 'react-native';

// Used only by older builds that render native screens without the WebView.
export default function ScreenEntrance({ children, scene, style }) {
  const [progress] = useState(() => new Animated.Value(1));
  useEffect(() => {
    let current = true;
    function settle() {
      progress.stopAnimation();
      progress.setValue(1);
    }
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', reduced => {
      if (reduced) {
        current = false;
        settle();
      }
    });
    AccessibilityInfo.isReduceMotionEnabled().then(reduced => {
      if (!current || reduced) return;
      progress.setValue(0);
      Animated.timing(progress, {
        toValue: 1, duration: 190, easing: Easing.out(Easing.cubic), useNativeDriver: true,
      }).start();
    }).catch(() => {});
    return () => {
      current = false;
      subscription.remove();
      settle();
    };
  }, [progress, scene]);
  return (
    <Animated.View style={[style, {
      opacity: progress.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1] }),
      transform: [{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [7, 0] }) }],
    }]}>
      {children}
    </Animated.View>
  );
}
