Widget actions(BuildContext context) => Tooltip(
      message: AppLocalizations.of(
        context,
      ).addSuggestion,
      child: IconButton(
        onPressed: add,
        icon: const Icon(Icons.add),
      ),
    );
