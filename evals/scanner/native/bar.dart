// fixture: Flutter icon buttons and navigation labels
Widget actions(VoidCallback onShare, VoidCallback onClose) {
  return Row(children: [
    IconButton(
      icon: const Icon(Icons.share),
      onPressed: onShare,
    ),
    IconButton(
      icon: const Icon(Icons.close),
      tooltip: 'Close',
      onPressed: onClose,
    ),
  ]);
}

Widget nav(int index, ValueChanged<int> onTap) {
  return BottomNavigationBar(
    currentIndex: index,
    onTap: onTap,
    showUnselectedLabels: false,
    items: const [
      BottomNavigationBarItem(icon: Icon(Icons.home), label: 'Home'),
      BottomNavigationBarItem(icon: Icon(Icons.search), label: 'Search'),
    ],
  );
}
