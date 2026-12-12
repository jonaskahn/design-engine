// fixture: icon buttons and navigation items in Compose
@Composable
fun Actions(onClose: () -> Unit, onMore: () -> Unit) {
    IconButton(onClick = onMore) {
        Icon(Icons.Outlined.MoreVert, contentDescription = null)
    }
    IconButton(onClick = onClose) {
        Icon(Icons.Outlined.Close, contentDescription = "Close")
    }
}

@Composable
fun BottomBar(selected: Int, onSelect: (Int) -> Unit) {
    NavigationBar {
        NavigationBarItem(
            selected = selected == 0,
            onClick = { onSelect(0) },
            icon = { Icon(Icons.Outlined.Home, contentDescription = "Home") },
        )
        NavigationBarItem(
            selected = selected == 1,
            onClick = { onSelect(1) },
            icon = { Icon(Icons.Outlined.Search, contentDescription = null) },
            label = { Text("Search") },
        )
    }
}
