import SwiftUI

struct SettingsView: View {
    @AppStorage("weekStart") private var weekStart = 2
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    var body: some View {
        NavigationStack {
            Form {
                Section("Calendar") {
                    Picker("Week starts on", selection: $weekStart) {
                        Text("Sunday").tag(1)
                        Text("Monday").tag(2)
                    }
                }
                Section {
                    Button("Delete account", role: .destructive) { }
                } footer: {
                    Text("Your notes stay on this device.")
                }
            }
            .navigationTitle("Settings")
            .toolbar {
                ToolbarItem(placement: .confirmationAction) { Button("Done") { } }
            }
        }
        .animation(reduceMotion ? nil : .default, value: weekStart)
    }
}
