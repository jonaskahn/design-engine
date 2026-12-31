export const Cell = ({ children }: Props) => <td onClick={(e) => e.stopPropagation()}>{children}</td>
