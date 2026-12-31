import 'package:flutter/material.dart';

final theme = ThemeData(
  pageTransitionsTheme: const PageTransitionsTheme(builders: {
    TargetPlatform.android: FadeUpwardsPageTransitionsBuilder(),
    TargetPlatform.iOS: FadeUpwardsPageTransitionsBuilder(),
  }),
);

Widget price(String text) => Text(text, textScaler: TextScaler.noScaling);
