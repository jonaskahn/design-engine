import 'package:flutter/material.dart';

class NotePage extends StatelessWidget {
  const NotePage({super.key, required this.note});
  final Note note;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    return Scaffold(
      appBar: AppBar(
        title: Text(note.title),
        actions: [
          IconButton(
            tooltip: 'Share note',
            icon: const Icon(Icons.share_outlined),
            onPressed: () {},
          ),
        ],
      ),
      body: Card(
        color: scheme.surfaceContainerLow,
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Text(note.body, style: Theme.of(context).textTheme.bodyLarge),
        ),
      ),
    );
  }
}
