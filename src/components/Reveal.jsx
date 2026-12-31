// Lightweight CSS entrance (replaces framer-motion: smaller bundle, faster LCP).
export default function Reveal({ children, i = 0, className = '', as: Tag = 'div', style, ...rest }) {
  return (
    <Tag className={`reveal ${className}`.trim()} style={{ '--ri': i, ...style }} {...rest}>
      {children}
    </Tag>
  )
}
