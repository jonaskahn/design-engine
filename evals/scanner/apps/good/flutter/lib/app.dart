import 'package:material_ui/material_ui.dart';
import 'package:flutter/material.dart' as legacy;

final theme = ThemeData(
  pageTransitionsTheme: const PageTransitionsTheme(builders: {
    TargetPlatform.android: PredictiveBackPageTransitionsBuilder(),
    TargetPlatform.iOS: CupertinoPageTransitionsBuilder(),
  }),
);

Widget glyph(IconData icon) => Text(String.fromCharCode(icon.codePoint), textScaler: TextScaler.noScaling);
