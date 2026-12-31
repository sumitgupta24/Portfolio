# Portfolio design direction

The portfolio introduces Sumit as a product engineer who works across mobile interfaces and production systems. The primary audience is engineering teams and collaborators who need to understand his work quickly.

## Visual system

- Paper `#f8f9f6`: quiet background with breathing room.
- Graphite `#222930`: primary text and controls.
- Cobalt `#224be5`: system diagram, selected filters, links.
- Slate `#606971`: secondary text.
- Mist `#dce0db`: structural dividers.
- Signal orange `#c74b27`: small status markers.

Manrope carries headings and the name; DM Sans carries reading text. Both are self-hosted variable fonts. Headings are large, closely spaced, and left aligned. No external font request is required.

## Layout

```text
Name                              Work / Experience / About / Contact

Software engineer                 Interactive system diagram
Large introduction                Client -> services -> data
Work / contact actions            Details on selection

Current role at Vutto              Core production stack

Experience                        Two roles, one progression
Selected projects                 Filter + large previews + archive
About                             Portrait + education + coding profiles
Contact                           Email / copy / social links
```

## Review of the direction

An initial cream/serif editorial treatment was too detached from Sumit's engineering work. The revised design uses a blue working diagram as the distinctive hero, with restrained sans-serif typography and actual project screenshots. The diagram is an illustrative exploration of his stack, not a disclosure of Vutto's internal architecture.

Motion responds to selecting a system layer, project filtering, and mobile navigation. Content stays visible without animation or viewport observers.
