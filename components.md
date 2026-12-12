# Components

The markup and classes for each component. The styles are in `css/components.css`. Every component is drawn in `examples/index.html`. The rules for colour, type and words are in `design-system.md`.

Every class starts with `mass-`. A class with two hyphens, such as `mass-button--secondary`, changes a component and is used with the base class. A class with two underscores, such as `mass-card__title`, is a part inside a component.

The design system ships no JavaScript. Where a component needs behaviour, this page says what the page must do.

## Theme regions

`mass-dark` makes a region charcoal with white text. Every component inside follows. `mass-light` switches back inside a dark region.

```html
<section class="mass-band mass-dark">
  <div class="mass-container">
    <h2>Why choose us</h2>
    <a class="mass-button" href="/contact">Get a quote</a>
  </div>
</section>
```

## Layout

| Class                                        | What it does                                                     |
| -------------------------------------------- | ---------------------------------------------------------------- |
| `mass-container`                             | Centres content at 980px with padding at the sides               |
| `mass-container--narrow`, `--text`, `--wide` | The same at 460px, 780px or 1280px                               |
| `mass-band`                                  | A full-width section with padding above and below                |
| `mass-band--surface`, `mass-band--tint`      | A band on the quiet grey or on the blue tint                     |
| `mass-stack`, `mass-stack--loose`            | Children one under the other, 16px or 32px apart                 |
| `mass-cluster`                               | Children side by side, wrapping. For a row of buttons or badges. |
| `mass-grid`                                  | Equal columns that wrap. One column on a phone.                  |
| `mass-center`                                | Centres text, and the `mass-cluster` inside it                   |

```html
<section class="mass-band mass-band--surface">
  <div class="mass-container mass-stack">
    <h2>What we do</h2>
    <div class="mass-grid">
      <article class="mass-card">...</article>
      <article class="mass-card">...</article>
    </div>
  </div>
</section>
```

## Text

Plain `h1` to `h6`, `p`, `ul`, `a`, `strong`, `small`, `code` and `hr` are styled by `css/base.css` and need no class.

| Class                  | What it does                                            |
| ---------------------- | ------------------------------------------------------- |
| `mass-display`         | The largest size, for one line in a hero                |
| `mass-lead`            | A lead paragraph: 18px, semibold                        |
| `mass-muted`           | Muted text                                              |
| `mass-prose`           | Long reading: 18px, generous line height, 780px at most |
| `mass-link`            | A link, where `css/base.css` is not loaded              |
| `mass-rule`            | A thin rule in the logo gradient. Decoration.           |
| `mass-visually-hidden` | Hidden on screen, still read by a screen reader         |
| `mass-skip-link`       | The first link on a page. It appears when it has focus. |

```html
<a class="mass-skip-link" href="#main">Skip to content</a>
<hr class="mass-rule" />
```

## Buttons

Use a `<button>` for an action and an `<a>` for a link to another page. Both take the same classes. A screen has one main button.

| Class                    | What it does                                   |
| ------------------------ | ---------------------------------------------- |
| `mass-button`            | The main button: filled blue                   |
| `mass-button--secondary` | An outline. Fills on hover.                    |
| `mass-button--danger`    | For an action that deletes or cannot be undone |
| `mass-button--large`     | 56px high. The main action on a phone screen.  |
| `mass-button--block`     | As wide as its container                       |

```html
<button class="mass-button" type="submit">Send request</button>
<a class="mass-button mass-button--secondary" href="/services">Our services</a>
<button class="mass-button mass-button--danger" type="button">
  Delete entry
</button>
<button class="mass-button mass-button--large mass-button--block" type="button">
  Clock in
</button>
<button class="mass-button" type="button" disabled>Not available</button>
```

## Form fields

Every field has a visible label tied to it with `for` and `id`. A hint goes between the label and the field. An error goes under the field.

```html
<form class="mass-stack mass-stack--loose">
  <div class="mass-field">
    <label class="mass-label" for="email">Email</label>
    <input
      class="mass-input"
      id="email"
      name="email"
      type="email"
      autocomplete="email"
      required
    />
  </div>

  <div class="mass-field">
    <label class="mass-label" for="phone">Phone</label>
    <p class="mass-hint" id="phone-hint">Optional. We call on weekdays.</p>
    <input
      class="mass-input"
      id="phone"
      name="phone"
      type="tel"
      autocomplete="tel"
      aria-describedby="phone-hint"
    />
  </div>

  <div class="mass-field">
    <label class="mass-label" for="position">Position</label>
    <select class="mass-input" id="position" name="position">
      <option>Labourer</option>
      <option>Site Foreman</option>
    </select>
  </div>

  <div class="mass-field">
    <label class="mass-label" for="comments">Comments</label>
    <textarea class="mass-input" id="comments" name="comments"></textarea>
  </div>

  <label class="mass-check">
    <input type="checkbox" name="callback" />
    <span>Call me back</span>
  </label>

  <button class="mass-button" type="submit">Send request</button>
</form>
```

A field with an error has `aria-invalid="true"` and points at its message with `aria-describedby`. The message says what to do.

```html
<div class="mass-field">
  <label class="mass-label" for="email">Email</label>
  <input
    class="mass-input"
    id="email"
    name="email"
    type="email"
    aria-invalid="true"
    aria-describedby="email-error"
  />
  <p class="mass-error" id="email-error">
    Enter an email address, like name@example.com.
  </p>
</div>
```

A group of checkboxes or radio buttons goes in a fieldset:

```html
<fieldset class="mass-fieldset">
  <legend class="mass-legend">Shift</legend>
  <label class="mass-check">
    <input type="radio" name="shift" value="day" />
    <span>Day</span>
  </label>
  <label class="mass-check">
    <input type="radio" name="shift" value="night" />
    <span>Night</span>
  </label>
</fieldset>
```

## Cards

```html
<article class="mass-card mass-card--accent">
  <h3 class="mass-card__title">Demolition</h3>
  <p>Text about the service.</p>
  <p class="mass-card__footer">
    <a class="mass-link" href="/services">Ask about demolition</a>
  </p>
</article>
```

`mass-card--accent` adds the logo gradient along the top edge. `mass-card__footer` sits at the bottom, so links line up across a row of cards. Use the heading level that fits the page.

## Header, brand and navigation

The header is charcoal on every page: it carries `mass-dark`. The company name is text next to the mark, so the image has an empty `alt`.

```html
<header class="mass-header mass-header--sticky mass-dark">
  <div class="mass-header__inner">
    <a class="mass-brand" href="/">
      <img
        class="mass-brand__mark"
        src="/mass-mark.svg"
        alt=""
        width="700"
        height="623"
      />
      <span class="mass-brand__name">
        <span>MASS</span>
        <span>Excavation &amp; Demolition</span>
      </span>
    </a>
    <button
      class="mass-nav-toggle"
      type="button"
      aria-expanded="false"
      aria-controls="site-nav"
    >
      Menu
    </button>
    <nav class="mass-nav" id="site-nav" aria-label="Main">
      <ul class="mass-nav__list">
        <li><a class="mass-nav__link" href="/about">About</a></li>
        <li>
          <a class="mass-nav__link" href="/services" aria-current="page"
            >Services</a
          >
        </li>
        <li><a class="mass-nav__link" href="/contact">Contact</a></li>
      </ul>
    </nav>
  </div>
</header>
```

- Below 768px the links are a list under the header, and the "Menu" button opens and closes it. From 768px the button is hidden and the links are a row.
- The page must switch `aria-expanded` on the button between `"false"` and `"true"` when it is pressed. The CSS hides the list while it is `"false"`. Nothing else is needed.
- Without the button, the list is always shown.
- Mark the link to the current page with `aria-current="page"`.
- `mass-header--sticky` keeps the header at the top while the page scrolls. Leave it off for a header that scrolls away.

## Hero

The band at the top of a page. One heading, one lead paragraph, one or two buttons. It ends with a thin rule in the logo gradient.

```html
<section class="mass-hero mass-dark">
  <div class="mass-container">
    <h1 class="mass-hero__title">Ottawa's earthwork expert</h1>
    <p class="mass-hero__lead">One or two sentences.</p>
    <div class="mass-cluster">
      <a class="mass-button mass-button--large" href="/contact">Get a quote</a>
      <a
        class="mass-button mass-button--secondary mass-button--large"
        href="/services"
        >Our services</a
      >
    </div>
  </div>
</section>
```

Add `mass-center` to the container to centre it. Leave `mass-dark` off for a white hero.

## Footer

```html
<footer class="mass-footer mass-dark">
  <div class="mass-container">
    <p class="mass-footer__name">MASS Excavation &amp; Demolition</p>
    <ul class="mass-footer__list">
      <li>
        <a href="mailto:info@massexcavationdemolition.com"
          >info@massexcavationdemolition.com</a
        >
      </li>
      <li><a href="tel:+16138772052">1 (613) 877-2052</a></li>
      <li>6571 Bank St, PO Box 52, Greely ON K4P 1N4</li>
    </ul>
    <p class="mass-footer__legal">&copy; MASS Excavation &amp; Demolition</p>
  </div>
</footer>
```

## Alerts

A message about something that happened or needs attention. The first line is a short title. The words carry the meaning, not the colour.

| Class                 | Use                       |
| --------------------- | ------------------------- |
| `mass-alert`          | Information               |
| `mass-alert--success` | Something worked          |
| `mass-alert--warning` | Something needs attention |
| `mass-alert--danger`  | Something failed          |

```html
<div class="mass-alert mass-alert--success" role="status">
  <p class="mass-alert__title">Saved</p>
  <p>Your hours for Monday are saved.</p>
</div>

<div class="mass-alert mass-alert--danger" role="alert">
  <p class="mass-alert__title">Not sent</p>
  <p>The request did not go through. Check the email address and try again.</p>
</div>
```

Use `role="status"` for a message that appears after an action, and `role="alert"` for a failure the person must see now. A message that is on the page from the start needs no role.

## Badges

A short status label. Always a word, never colour alone.

```html
<span class="mass-badge">Draft</span>
<span class="mass-badge mass-badge--info">Sent</span>
<span class="mass-badge mass-badge--success">Approved</span>
<span class="mass-badge mass-badge--warning">Waiting</span>
<span class="mass-badge mass-badge--danger">Rejected</span>
```

## Tables

The wrapper lets a wide table scroll sideways inside its own box on a phone. It can be reached by keyboard, so it has `tabindex="0"`, `role="region"` and a name.

```html
<div
  class="mass-table-wrap"
  tabindex="0"
  role="region"
  aria-label="Hours this week"
>
  <table class="mass-table">
    <caption>
      Hours this week
    </caption>
    <thead>
      <tr>
        <th scope="col">Day</th>
        <th scope="col">Work</th>
        <th scope="col" class="mass-table__num">Hours</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Monday</th>
        <td>Demolition</td>
        <td class="mass-table__num">9.5</td>
      </tr>
    </tbody>
  </table>
</div>
```

`mass-table__num` right-aligns a column of numbers. Give every header cell a `scope`.

## With Tailwind

`tailwind.css` gives utilities with the token names: `bg-bg`, `bg-surface`, `text-text`, `text-text-muted`, `text-heading`, `bg-action`, `text-on-action`, `border-border-strong`, `text-danger`, `rounded-pill`, `max-w-content`, `px-gutter`, `py-section`, `min-h-control`, `shadow-raised`. Spacing utilities use the 4px step, so `p-4` is 16px. `README.md` shows the imports, including how to load these component classes next to Tailwind.
