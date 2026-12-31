Widget orderRow(Order order) => Container(
  decoration: BoxDecoration(color: Color(0xFFFF00AA), borderRadius: BorderRadius.circular(13)),
  child: Text(order.name, style: TextStyle(fontSize: 17, fontFamily: 'Georgia')),
);
