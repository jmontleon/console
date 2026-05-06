/* Copyright Contributors to the Open Cluster Management project */

import {
	Label, LabelGroup, LabelProps,
	LabelGroupProps
} from '@patternfly/react-core';

import { useTranslation } from '../../lib/acm-i18next'

export function AcmChipGroup(
  props: Omit<LabelGroupProps, 'ref'> &
    ({ categoryName: string; 'aria-label'?: never } | { categoryName?: never; 'aria-label': string })
) {
  const {
    'aria-label': ariaLabel,
    categoryName,
    closeBtnAriaLabel,
    collapsedText,
    expandedText,
    children,
    ...otherProps
  } = props
  const { t } = useTranslation()
  return (
    <LabelGroup
      closeBtnAriaLabel={closeBtnAriaLabel ?? t('Clear all')}
      collapsedText={collapsedText ?? t('{{remaining}} more', { remaining: '${remaining}' })}
      expandedText={expandedText ?? t('Show less')}
      {...otherProps}
    >
      {children}
    </LabelGroup>
  )
}

export function AcmChip(props: Omit<LabelProps, 'ref'> & { isReadOnly?: boolean }) {
  const { children, color, isReadOnly, onClose, onClick, ...otherProps } = props
  const { t } = useTranslation()
  const handleClose = isReadOnly ? undefined : (onClose || onClick)
  return (
    <Label variant="outline" closeBtnAriaLabel={isReadOnly ? undefined : t('Close')} color={color as LabelProps['color']} onClose={handleClose} {...otherProps}>
      {children}
    </Label>
  )
}
