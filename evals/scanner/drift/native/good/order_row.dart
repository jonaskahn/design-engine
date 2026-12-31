Widget orderRow(BuildContext context, Order order) => Container(
  decoration: BoxDecoration(color: Color.fromARGB(255, 34, 103, 102), borderRadius: BorderRadius.circular(8)),
  child: Text(order.name, style: Theme.of(context).textTheme.titleMedium?.copyWith(fontSize: 16, fontFamily: 'Work Sans')),
);
