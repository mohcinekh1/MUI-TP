# Référence Material UI v5 — Format compact

## ThemeProvider
> Injecte le thème dans l'arbre React.
```jsx
import { ThemeProvider } from "@mui/material";
<ThemeProvider theme={theme}><App /></ThemeProvider>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| theme | object | — | Objet thème (createTheme) |

---

## createTheme
> Crée un thème personnalisé (palette, typography, shape).
```jsx
import { createTheme } from "@mui/material";
const theme = createTheme({ palette: { primary: { main: "#6366f1" } }, shape: { borderRadius: 12 } });
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| palette.mode | 'light'\|'dark' | 'light' | Mode clair/sombre |
| palette.primary | object | — | Couleur primaire |
| typography.fontFamily | string | — | Police globale |
| shape.borderRadius | number | 4 | Rayon des coins |

---

## CssBaseline
> Reset CSS global + styles de base.
```jsx
import { CssBaseline } from "@mui/material";
<CssBaseline />
```

---

## prop sx
> Styles inline avec accès au thème (1 unité = 8px).
```jsx
<Box sx={{ m: 2, p: 3, bgcolor: "primary.main", display: "flex", gap: 1, borderRadius: 2 }} />
```
| Abréviation | Propriété | Exemple |
|-------------|-----------|---------|
| m, mt, mb, mx, my | margin | m={2} = 16px |
| p, pt, pb, px, py | padding | p={3} = 24px |
| bgcolor | background-color | bgcolor="primary.main" |
| display, flexGrow, gap | — | display="flex" |

---

## Box
> Conteneur universel avec sx, équivalent div.
```jsx
import { Box } from "@mui/material";
<Box sx={{ display: "flex", p: 2 }} component="main">Contenu</Box>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| sx | object | — | Styles |
| component | string | 'div' | Élément DOM rendu |

---

## Container
> Conteneur centré avec largeur max responsive.
```jsx
import { Container } from "@mui/material";
<Container maxWidth="lg" fixed>Contenu</Container>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| maxWidth | 'xs'\|'sm'\|'md'\|'lg'\|'xl' | 'lg' | Largeur max |
| fixed | boolean | false | Largeur fixe |

---

## Grid
> Grille responsive (container + item).
```jsx
import { Grid } from "@mui/material";
<Grid container spacing={2}><Grid item xs={12} md={6}>Col</Grid></Grid>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| container | boolean | false | Conteneur de grille |
| item | boolean | false | Élément de grille |
| xs, sm, md, lg, xl | 1-12 | — | Colonnes par breakpoint |
| spacing | 0-10 | 0 | Espacement (×8px) |

---

## Stack
> Flexbox avec direction et espacement.
```jsx
import { Stack } from "@mui/material";
<Stack direction="row" spacing={2} divider={<Divider />}>...</Stack>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| direction | 'row'\|'column' | 'column' | Direction flex |
| spacing | number | 0 | Espacement enfants |
| divider | node | — | Séparateur entre items |

---

## Paper
> Surface avec fond et ombre.
```jsx
import { Paper } from "@mui/material";
<Paper elevation={3} variant="outlined" square={false}>Contenu</Paper>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| elevation | 0-24 | 1 | Profondeur ombre |
| variant | 'elevation'\|'outlined' | 'elevation' | Style |
| square | boolean | false | Coins carrés |

---

## Typography
> Texte avec variants prédéfinis.
```jsx
import { Typography } from "@mui/material";
<Typography variant="h6" align="center" gutterBottom>Texte</Typography>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| variant | h1-h6, body1, body2, caption, button... | body1 | Style typo |
| align | 'left'\|'center'\|'right' | inherit | Alignement |
| gutterBottom | boolean | false | Marge basse |
| component | string | — | Élément DOM |

---

## Button
> Bouton d'action avec icônes.
```jsx
import { Button } from "@mui/material";
<Button variant="contained" color="primary" startIcon={<AddIcon />}>Ajouter</Button>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| variant | 'contained'\|'outlined'\|'text' | 'text' | Style |
| color | 'primary'\|'secondary'\|'error'... | 'primary' | Couleur |
| size | 'small'\|'medium'\|'large' | 'medium' | Taille |
| disabled | boolean | false | Désactivé |

---

## IconButton
> Bouton compact pour icône uniquement.
```jsx
import { IconButton } from "@mui/material";
<IconButton color="primary" edge="start" size="small"><MenuIcon /></IconButton>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| color | 'primary'\|'inherit'... | 'default' | Couleur |
| size | 'small'\|'medium' | 'medium' | Taille |
| edge | 'start'\|'end' | — | Alignement bord |
| disabled | boolean | false | Désactivé |

---

## ButtonGroup
> Groupe de boutons regroupés.
```jsx
import { ButtonGroup } from "@mui/material";
<ButtonGroup variant="contained" orientation="vertical"><Button>1</Button><Button>2</Button></ButtonGroup>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| variant | 'contained'\|'outlined'\|'text' | 'outlined' | Style |
| orientation | 'horizontal'\|'vertical' | 'horizontal' | Direction |
| size | 'small'\|'medium' | 'medium' | Taille |

---

## TextField
> Champ de saisie avec label et validation.
```jsx
import { TextField } from "@mui/material";
<TextField label="Email" variant="outlined" fullWidth error helperText="Erreur" value={val} onChange={onChange} />
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| variant | 'outlined'\|'filled'\|'standard' | 'outlined' | Style |
| fullWidth | boolean | false | Pleine largeur |
| error | boolean | false | État erreur |
| helperText | string | — | Message sous le champ |

---

## Autocomplete
> Champ avec suggestions et autocomplétion.
```jsx
import { Autocomplete } from "@mui/material";
<Autocomplete options={["A","B"]} value={val} onChange={(e,v)=>setVal(v)} renderInput={(p)=><TextField {...p} label="Ville"/>} />
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| options | array | — | Liste options |
| value | any | — | Valeur sélectionnée |
| onChange | function | — | (e, value) => |
| renderInput | function | — | Rend le TextField |

---

## Select + MenuItem
> Liste déroulante.
```jsx
import { Select, MenuItem } from "@mui/material";
<Select value={val} onChange={e=>setVal(e.target.value)}><MenuItem value="a">A</MenuItem></Select>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| value | any | — | Valeur sélectionnée |
| onChange | function | — | (e) => |
| multiple | boolean | false | Multi-sélection |
| renderValue | function | — | Affiche valeur custom |

---

## Checkbox + FormControlLabel
> Case à cocher avec libellé.
```jsx
import { Checkbox, FormControlLabel } from "@mui/material";
<FormControlLabel control={<Checkbox checked={ok} onChange={e=>setOk(e.target.checked)} color="primary"/>} label="Actif" />
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| checked | boolean | false | État coché |
| onChange | function | — | (e) => |
| color | 'primary'\|'secondary'... | 'primary' | Couleur |
| indeterminate | boolean | false | État indéterminé |

---

## Radio + RadioGroup
> Boutons radio pour choix unique.
```jsx
import { Radio, RadioGroup } from "@mui/material";
<RadioGroup value={val} onChange={e=>setVal(e.target.value)}><FormControlLabel value="a" control={<Radio/>} label="A"/></RadioGroup>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| value | string | — | Valeur sélectionnée |
| onChange | function | — | (e) => |
| name | string | — | Nom du groupe |

---

## Switch
> Interrupteur on/off.
```jsx
import { Switch } from "@mui/material";
<Switch checked={dark} onChange={e=>setDark(e.target.checked)} color="primary" size="small" />
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| checked | boolean | false | État allumé |
| onChange | function | — | (e) => |
| color | 'primary'\|'secondary'... | 'primary' | Couleur |
| size | 'small'\|'medium' | 'medium' | Taille |

---

## Slider
> Curseur pour valeur numérique.
```jsx
import { Slider } from "@mui/material";
<Slider value={val} onChange={(e,v)=>setVal(v)} min={0} max={100} valueLabelDisplay="auto" />
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| value | number \| [n,n] | — | Valeur(s) |
| onChange | function | — | (e, value) => |
| min, max | number | 0, 100 | Bornes |
| valueLabelDisplay | 'auto'\|'on'\|'off' | 'off' | Affichage label |

---

## Rating
> Notation par étoiles.
```jsx
import { Rating } from "@mui/material";
<Rating value={3} onChange={(e,v)=>setVal(v)} precision={0.5} readOnly />
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| value | number | null | Note actuelle |
| onChange | function | — | (e, value) => |
| precision | number | 1 | Pas (0.5 = demi-étoile) |
| readOnly | boolean | false | Lecture seule |

---

## AppBar + Toolbar
> Barre de navigation fixe en haut.
```jsx
import { AppBar, Toolbar } from "@mui/material";
<AppBar position="fixed" color="primary"><Toolbar><Typography variant="h6">Titre</Typography></Toolbar></AppBar>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| position | 'fixed'\|'static'\|'sticky' | 'fixed' | Position |
| color | 'primary'\|'transparent'... | 'primary' | Couleur |
| elevation | number | 4 | Ombre |

---

## Drawer
> Menu latéral coulissant.
```jsx
import { Drawer } from "@mui/material";
<Drawer variant="temporary" anchor="left" open={open} onClose={()=>setOpen(false)}>...</Drawer>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| variant | 'permanent'\|'persistent'\|'temporary' | 'temporary' | Comportement |
| anchor | 'left'\|'right'\|'top'\|'bottom' | 'left' | Côté |
| open | boolean | — | Visible |
| onClose | function | — | Fermeture |

---

## Tabs + Tab
> Onglets pour basculer entre contenus.
```jsx
import { Tabs, Tab } from "@mui/material";
const [v, setV] = useState(0);
<Tabs value={v} onChange={(e,n)=>setV(n)}><Tab label="Tab 1"/><Tab label="Tab 2"/></Tabs>
{v===0 && <div>Contenu 1</div>}
{v===1 && <div>Contenu 2</div>}
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| value | number | — | Index actif |
| onChange | function | — | (e, index) => |
| variant | 'scrollable'\|'fullWidth' | 'scrollable' | Style |
| orientation | 'horizontal'\|'vertical' | 'horizontal' | Direction |

---

## Menu + MenuItem
> Menu contextuel (dropdown).
```jsx
import { Menu, MenuItem } from "@mui/material";
const [anchor, setAnchor] = useState(null);
<IconButton onClick={e=>setAnchor(e.currentTarget)}>...</IconButton>
<Menu anchorEl={anchor} open={!!anchor} onClose={()=>setAnchor(null)}><MenuItem onClick={...}>A</MenuItem></Menu>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| anchorEl | element | null | Élément d'ancrage |
| open | boolean | false | Visible |
| onClose | function | — | Fermeture |
| anchorOrigin | object | — | Position menu |

---

## Breadcrumbs
> Fil d'Ariane de navigation.
```jsx
import { Breadcrumbs, Link } from "@mui/material";
<Breadcrumbs separator="/"><Link href="/">Accueil</Link><Typography>Page</Typography></Breadcrumbs>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| separator | node | '/' | Séparateur |
| maxItems | number | 8 | Items max avant collapse |

---

## Link
> Lien hypertexte stylisé.
```jsx
import { Link } from "@mui/material";
<Link href="/page" color="primary" underline="hover">Lien</Link>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| href | string | — | URL |
| color | 'primary'\|'inherit'... | 'primary' | Couleur |
| underline | 'none'\|'hover'\|'always' | 'always' | Soulignement |
| component | string | 'a' | Élément (ex: RouterLink) |

---

## Table
> Tableau HTML stylisé.
```jsx
import { Table, TableHead, TableBody, TableRow, TableCell, TableContainer } from "@mui/material";
<TableContainer><Table><TableHead><TableRow><TableCell>Col</TableCell></TableRow></TableHead><TableBody>...</TableBody></Table></TableContainer>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| size | 'small'\|'medium' | 'medium' | Densité |
| stickyHeader | boolean | false | En-tête fixe |

---

## DataGrid (@mui/x-data-grid)
> Tableau avancé avec tri, filtre, pagination.
```jsx
import { DataGrid } from "@mui/x-data-grid";
<DataGrid rows={rows} columns={columns} pageSize={10} autoHeight checkboxSelection />
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| rows | array | — | Données |
| columns | array | — | Config colonnes (field, headerName, width, renderCell) |
| pageSize | number | 25 | Lignes par page |
| autoHeight | boolean | false | Hauteur auto |

---

## List + ListItem + ListItemButton + ListItemIcon + ListItemText
> Liste d'éléments avec icône et texte.
```jsx
import { List, ListItem, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
<List><ListItem disablePadding><ListItemButton selected><ListItemIcon><Icon/></ListItemIcon><ListItemText primary="Item"/></ListItemButton></ListItem></List>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| disablePadding | boolean | false | Supprime padding |
| selected | boolean | false | Item sélectionné |
| primary | string | — | Texte principal |

---

## Card
> Carte avec header, contenu, actions.
```jsx
import { Card, CardHeader, CardContent, CardActions, CardMedia } from "@mui/material";
<Card><CardHeader title="Titre"/><CardMedia component="img" height="140" src="..."/><CardContent>...</CardContent><CardActions>...</CardActions></Card>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| elevation | 0-24 | 1 | Ombre |
| variant | 'elevation'\|'outlined' | 'elevation' | Style |

---

## Avatar + AvatarGroup
> Image ou initiales utilisateur.
```jsx
import { Avatar, AvatarGroup } from "@mui/material";
<Avatar sx={{bgcolor:"primary.main"}}>AB</Avatar>
<AvatarGroup max={4}><Avatar>A</Avatar><Avatar>B</Avatar></AvatarGroup>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| src | string | — | URL image |
| variant | 'circular'\|'rounded'\|'square' | 'circular' | Forme |
| max | number | — | Max visible (AvatarGroup) |

---

## Badge
> Indicateur (nombre ou point) sur un composant.
```jsx
import { Badge } from "@mui/material";
<Badge badgeContent={4} color="error"><NotificationsIcon/></Badge>
<Badge variant="dot" color="success"><Avatar/></Badge>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| badgeContent | number \| string | — | Contenu (nombre) |
| color | 'primary'\|'error'... | 'default' | Couleur |
| variant | 'standard'\|'dot' | 'standard' | Style |
| invisible | boolean | false | Masqué |

---

## Chip
> Étiquette compacte (tag, statut).
```jsx
import { Chip } from "@mui/material";
<Chip label="Actif" color="success" onDelete={()=>{}} icon={<Icon/>} onClick={()=>{}} />
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| label | string | — | Texte |
| color | 'primary'\|'default'... | 'default' | Couleur |
| variant | 'filled'\|'outlined' | 'filled' | Style |
| onDelete | function | — | Bouton supprimer |

---

## Tooltip
> Info-bulle au survol.
```jsx
import { Tooltip } from "@mui/material";
<Tooltip title="Description" placement="top" arrow><Button>Hover</Button></Tooltip>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| title | node | — | Contenu tooltip |
| placement | 'top'\|'bottom'... | 'bottom' | Position |
| arrow | boolean | false | Flèche |
| enterDelay | number | 100 | Délai apparition ms |

---

## Divider
> Ligne de séparation.
```jsx
import { Divider } from "@mui/material";
<Divider orientation="horizontal" variant="fullWidth" textAlign="center">OU</Divider>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| orientation | 'horizontal'\|'vertical' | 'horizontal' | Direction |
| variant | 'fullWidth'\|'inset'\|'middle' | 'fullWidth' | Style |
| flexItem | boolean | false | Pour Stack horizontal |

---

## Alert
> Message feedback (succès, erreur, warning, info).
```jsx
import { Alert } from "@mui/material";
<Alert severity="success" variant="filled" onClose={()=>{}} action={<Button>Undo</Button>>Message</Alert>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| severity | 'error'\|'warning'\|'info'\|'success' | 'success' | Type |
| variant | 'standard'\|'filled'\|'outlined' | 'standard' | Style |
| onClose | function | — | Fermer (X) |
| action | node | — | Bouton action |

---

## Snackbar
> Notification temporaire en bas/côté.
```jsx
import { Snackbar } from "@mui/material";
const [open, setOpen] = useState(false);
<Snackbar open={open} onClose={()=>setOpen(false)} autoHideDuration={3000} anchorOrigin={{vertical:"bottom",horizontal:"right"}} message="Succès" />
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| open | boolean | false | Visible |
| onClose | function | — | Fermeture |
| autoHideDuration | number | null | Auto-close ms |
| anchorOrigin | object | bottom center | Position |

---

## Dialog
> Fenêtre modale.
```jsx
import { Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";
<Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
  <DialogTitle>Titre</DialogTitle>
  <DialogContent>Contenu</DialogContent>
  <DialogActions><Button onClick={onClose}>Fermer</Button></DialogActions>
</Dialog>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| open | boolean | false | Visible |
| onClose | function | — | Fermeture |
| maxWidth | 'xs'\|'sm'\|'md'\|'lg' | 'sm' | Largeur max |
| fullWidth | boolean | false | Pleine largeur |

---

## CircularProgress + LinearProgress
> Indicateurs de chargement.
```jsx
import { CircularProgress, LinearProgress } from "@mui/material";
<CircularProgress variant="determinate" value={75} />
<LinearProgress variant="indeterminate" color="primary" />
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| variant | 'determinate'\|'indeterminate' | 'indeterminate' | Type |
| value | number | 0 | Progression 0-100 |
| color | 'primary'\|'secondary'... | 'primary' | Couleur |
| size | number | 40 | Taille (CircularProgress) |

---

## Skeleton
> Placeholder de chargement animé.
```jsx
import { Skeleton } from "@mui/material";
<Skeleton variant="text" width="80%" /><Skeleton variant="circular" width={40} height={40} /><Skeleton variant="rectangular" height={120} />
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| variant | 'text'\|'circular'\|'rectangular' | 'text' | Forme |
| width | number \| string | — | Largeur |
| height | number \| string | — | Hauteur |
| animation | 'pulse'\|'wave'\|false | 'pulse' | Animation |

---

## Accordion
> Sections repliables (FAQ).
```jsx
import { Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
<Accordion expanded={exp===0} onChange={(e,ok)=>setExp(ok?0:null)}>
  <AccordionSummary expandIcon={<ExpandMoreIcon/>}>Question</AccordionSummary>
  <AccordionDetails>Réponse</AccordionDetails>
</Accordion>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| expanded | boolean | false | Déplié |
| onChange | function | — | (e, expanded) => |
| defaultExpanded | boolean | false | Déplié par défaut |
| disableGutters | boolean | false | Supprime padding |

---

## DatePicker (@mui/x-date-pickers)
> Sélecteur de date.
```jsx
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
<LocalizationProvider dateAdapter={AdapterDayjs}>
  <DatePicker label="Date" value={date} onChange={setDate} slotProps={{textField:{fullWidth:true}}} />
</LocalizationProvider>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| value | Date \| null | null | Date sélectionnée |
| onChange | function | — | (value) => |
| label | string | — | Label champ |
| slotProps | object | — | Props TextField via slotProps.textField |

---

## Icons (@mui/icons-material)
> Icônes Material Design.
```jsx
import AddIcon from "@mui/icons-material/Add";
import { Delete, Edit } from "@mui/icons-material";
<AddIcon fontSize="small" color="primary" />
<Button startIcon={<AddIcon />}>Ajouter</Button>
```
| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| fontSize | 'small'\|'medium'\|'large'\|'inherit' | 'medium' | Taille |
| color | 'inherit'\|'primary'... | 'inherit' | Couleur |
| sx | object | — | Styles |

---

## useTheme()
> Accède au thème actuel.
```jsx
import { useTheme } from "@mui/material";
const theme = useTheme();
theme.palette.primary.main; theme.breakpoints.down("md");
```

---

## useMediaQuery()
> Requête média responsive en JS.
```jsx
import { useTheme, useMediaQuery } from "@mui/material";
const theme = useTheme();
const isMobile = useMediaQuery(theme.breakpoints.down("md"));
const isDesktop = useMediaQuery("(min-width:900px)");
```

---

## Breakpoints
| xs | sm | md | lg | xl |
|----|----|----|----|-----|
| 0px | 600px | 900px | 1200px | 1536px |

## Abréviations sx
| m | mt mb ml mr | mx my | p | pt pb pl pr | px py | bgcolor | color | display | gap | borderRadius |
