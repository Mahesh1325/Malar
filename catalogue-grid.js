import { h, render } from 'preact'

function Card({ product, labels }) {
 const { id, photo, name, price, unit, description, saved } = product
 return h('article', { class: 'card' },
  h('button', { type: 'button', class: 'art', 'data-act': 'detail:' + id, 'aria-label': name },
   h(photo.tag, photo.props)),
  h('button', {
   type: 'button', class: 'icon save' + (saved ? ' loved' : ''),
   'data-act': 'save:' + id, 'aria-pressed': saved, 'aria-label': labels.save + name
  }, h('span', { dangerouslySetInnerHTML: { __html: labels.heart } })),
  h('div', { class: 'card-copy' },
   h('button', { type: 'button', class: 'name', 'data-act': 'detail:' + id }, name),
   description && h('p', { class: 'card-description' }, description),
   h('div', { class: 'price' },
    h('div', null, h('b', null, price), unit && h('small', null, ' / ' + unit)),
    h('button', {
     type: 'button', class: 'icon plus', 'data-act': 'add:' + id, 'aria-label': labels.add + name
    }, h('span', { dangerouslySetInnerHTML: { __html: labels.plus } }))))
 )
}

export function renderCatalogue(container, products, labels) {
 render(products.map(product => h(Card, {
  key: product.id,
  product,
  labels: { ...labels, save: product.saved ? labels.unsave : labels.save }
 })), container)
}
