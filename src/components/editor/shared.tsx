import { useState } from 'react';
import type { ReactNode } from 'react';
import { Button, Space, Tooltip } from 'antd';
import { AnimatePresence, motion } from 'framer-motion';
import {
  DeleteOutlined,
  DownOutlined,
  EyeInvisibleOutlined,
  EyeOutlined,
  UpOutlined,
} from '@ant-design/icons';
import { useI18n } from '../../i18n';

interface ListItemCardProps {
  title: string;
  visible?: boolean;
  onToggleVisible?: () => void;
  onDelete: () => void;
  defaultOpen?: boolean;
  dragHandle?: ReactNode;
  children: ReactNode;
}

export function ListItemCard({
  title,
  visible = true,
  onToggleVisible,
  onDelete,
  defaultOpen = true,
  dragHandle,
  children,
}: ListItemCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const { t } = useI18n();

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      style={{
        border: '1px solid var(--border-strong)',
        borderRadius: 8,
        marginBottom: 12,
        background: 'var(--card-bg)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '8px 12px',
          cursor: 'pointer',
          background: open ? 'var(--card-header-bg)' : 'var(--card-bg)',
          borderBottom: open ? '1px solid var(--border-color)' : 'none',
        }}
        onClick={() => setOpen((v) => !v)}
      >
        {dragHandle}
        <span
          style={{
            flex: 1,
            fontWeight: 600,
            fontSize: 15,
            opacity: visible ? 1 : 0.4,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {title || t('itemCard.untitled')}
        </span>
        <Space size={2} onClick={(e) => e.stopPropagation()}>
          {onToggleVisible ? (
            <Tooltip title={visible ? t('itemCard.hide') : t('itemCard.show')}>
              <Button
                type="text"
                size="small"
                icon={visible ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                onClick={onToggleVisible}
              />
            </Tooltip>
          ) : null}
          <Tooltip title={t('itemCard.delete')}>
            <Button
              type="text"
              size="small"
              danger
              icon={<DeleteOutlined />}
              onClick={onDelete}
            />
          </Tooltip>
          <Button type="text" size="small" icon={open ? <UpOutlined /> : <DownOutlined />} />
        </Space>
      </div>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="card-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ padding: 16 }}>{children}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
