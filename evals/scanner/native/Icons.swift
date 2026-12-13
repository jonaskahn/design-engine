TextField("Search messages", text: $query)
HStack { Image(systemName: "magnifyingglass"); TextField("Search", text: $query) }
List(items) { item in Text(item.title) }.toolbar {
    ToolbarItem(placement: .navigationBarLeading) { Button("Back") { dismiss() } }
    ToolbarItem { Button("Filter") { filter() } }
    ToolbarItem { Button("Save", systemImage: "square.and.arrow.down") { save() } }
}
Button("Close") { dismiss() }
