@Composable
fun Home(tab: Int, onTab: (Int) -> Unit) {
    Scaffold(bottomBar = {
        NavigationBar {
            tabs.forEachIndexed { i, t -> NavigationBarItem(tab == i, { onTab(i) }, { Icon(t.icon, null) }, label = { Text(t.name) }) }
        }
    }) { Rounds(it) }
}
