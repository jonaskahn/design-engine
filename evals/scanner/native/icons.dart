TextField(decoration: InputDecoration(hintText: 'Search files'));
TextField(decoration: InputDecoration(hintText: 'Search', prefixIcon: Icon(Icons.search)));
AppBar(
  leading: TextButton(onPressed: back, child: const Text('Back')),
  actions: [TextButton(onPressed: save, child: const Text('Save'))],
);
TextButton(onPressed: save, child: const Text('Save'));
