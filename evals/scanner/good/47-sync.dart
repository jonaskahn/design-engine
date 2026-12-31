import 'package:flutter/material.dart';
/// Rows once had border: Border(left: BorderSide(width: 4)) and a 🔥.
void sync() {
  debugPrint('🔄 sync');
  // Something went wrong here once: "Oops"
  throw StateError('Something went wrong');
}
