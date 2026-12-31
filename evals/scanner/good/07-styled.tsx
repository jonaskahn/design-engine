import styled, { css } from "styled-components"

export const Panel = styled.section<{ $selected?: boolean }>`
  padding: ${({ theme }) => theme.space[4]};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.surface};
  ${({ $selected }) => $selected && css`background: ${({ theme }) => theme.colors.surfaceSelected};`}
`
export const Label = styled.label`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.875rem;
  line-height: 1.5;
`
