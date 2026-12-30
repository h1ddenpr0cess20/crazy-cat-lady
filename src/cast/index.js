import { CAT_DEFS } from 'madness-classics/characters/cat';
import { dressed } from './looks.js';
import alien from 'madness-classics/characters/alien';
import archaeologist from 'madness-classics/characters/archaeologist';
import beerguy from 'madness-classics/characters/beerguy';
import blader from 'madness-classics/characters/blader';
import cabbie from 'madness-classics/characters/cabbie';
import clubber from 'madness-classics/characters/clubber';
import cop from 'madness-classics/characters/cop';
import corgi from 'madness-classics/characters/corgi';
import coroner from 'madness-classics/characters/coroner';
import cowboy from 'madness-classics/characters/cowboy';
import critic from 'madness-classics/characters/critic';
import cultist from 'madness-classics/characters/cultist';
import cyclist from 'madness-classics/characters/cyclist';
import dj from 'madness-classics/characters/dj';
import doomlord from 'madness-classics/characters/doomlord';
import drunk from 'madness-classics/characters/drunk';
import emo from 'madness-classics/characters/emo';
import engineer from 'madness-classics/characters/engineer';
import eurocrat from 'madness-classics/characters/eurocrat';
import floridaman from 'madness-classics/characters/floridaman';
import folkie from 'madness-classics/characters/folkie';
import foreman from 'madness-classics/characters/foreman';
import gatekeeper from 'madness-classics/characters/gatekeeper';
import gent from 'madness-classics/characters/gent';
import goth from 'madness-classics/characters/goth';
import hippie from 'madness-classics/characters/hippie';
import hipster from 'madness-classics/characters/hipster';
import hotdog from 'madness-classics/characters/hotdog';
import hxckid from 'madness-classics/characters/hxckid';
import influencer from 'madness-classics/characters/influencer';
import knight from 'madness-classics/characters/knight';
import lifeguard from 'madness-classics/characters/lifeguard';
import mascot from 'madness-classics/characters/mascot';
import medic from 'madness-classics/characters/medic';
import mime from 'madness-classics/characters/mime';
import mogul from 'madness-classics/characters/mogul';
import mourner from 'madness-classics/characters/mourner';
import neighbor from 'madness-classics/characters/neighbor';
import newsie from 'madness-classics/characters/newsie';
import nonna from 'madness-classics/characters/nonna';
import nuguy from 'madness-classics/characters/nuguy';
import pallbearer from 'madness-classics/characters/pallbearer';
import paparazzo from 'madness-classics/characters/paparazzo';
import pauser from 'madness-classics/characters/pauser';
import phone from 'madness-classics/characters/phone';
import poet from 'madness-classics/characters/poet';
import poser from 'madness-classics/characters/poser';
import promoter from 'madness-classics/characters/promoter';
import punk from 'madness-classics/characters/punk';
import purist from 'madness-classics/characters/purist';
import rat from 'madness-classics/characters/rat';
import raver from 'madness-classics/characters/raver';
import roadie from 'madness-classics/characters/roadie';
import robot from 'madness-classics/characters/robot';
import runner from 'madness-classics/characters/runner';
import scenekid from 'madness-classics/characters/scenekid';
import security from 'madness-classics/characters/security';
import skater from 'madness-classics/characters/skater';
import soundguy from 'madness-classics/characters/soundguy';
import stoner from 'madness-classics/characters/stoner';
import streetteam from 'madness-classics/characters/streetteam';
import suit from 'madness-classics/characters/suit';
import surfer from 'madness-classics/characters/surfer';
import tourist from 'madness-classics/characters/tourist';
import troll from 'madness-classics/characters/troll';
import waiter from 'madness-classics/characters/waiter';
import welder from 'madness-classics/characters/welder';
import wizard from 'madness-classics/characters/wizard';
import yeti from 'madness-classics/characters/yeti';
import zinekid from 'madness-classics/characters/zinekid';
import zombie from 'madness-classics/characters/zombie';
import barista from 'madness-classics/characters/barista';
import capoeira from 'madness-classics/characters/capoeira';
import crossingguard from 'madness-classics/characters/crossingguard';
import flamenco from 'madness-classics/characters/flamenco';
import gondolier from 'madness-classics/characters/gondolier';
import hawker from 'madness-classics/characters/hawker';
import mailcarrier from 'madness-classics/characters/mailcarrier';
import matador from 'madness-classics/characters/matador';
import ninja from 'madness-classics/characters/ninja';
import oldtimer from 'madness-classics/characters/oldtimer';
import pizzaiolo from 'madness-classics/characters/pizzaiolo';
import vendor from 'madness-classics/characters/vendor';
import shopper from 'madness-classics/characters/shopper';
import sumo from 'madness-classics/characters/sumo';

/** Everyone sculpted, by name, as the library has them (see `CAST`). */
const LIBRARY = {
  // The people of the town, and of further afield.
  barista, capoeira, crossingguard, flamenco, gondolier, hawker, mailcarrier, matador, ninja, oldtimer, pizzaiolo, vendor, shopper, sumo,
  alien, archaeologist, beerguy, blader, cabbie, clubber, cop, corgi, coroner, cowboy,
  critic, cultist, cyclist, dj, doomlord, drunk, emo, engineer, eurocrat, floridaman, folkie, foreman,
  gatekeeper, gent, goth, hippie, hipster, hotdog, hxckid, influencer, knight, lifeguard, mascot, medic,
  mime, mogul, mourner, neighbor, newsie, nonna, nuguy, pallbearer, paparazzo, pauser, phone, poet, poser,
  promoter, punk, purist, rat, raver, roadie, robot, runner, scenekid, security, skater, soundguy, stoner,
  streetteam, suit, agent: suit, rival: nonna, surfer, tourist, troll, waiter, welder, wizard, yeti, zinekid, zombie,
  // The lady's pack.
  ...CAT_DEFS,
};

/**
 * Everyone sculpted, by name (see foes.js for who they are and what they are called here): the library's people, each
 * in colors of their own (looks.js), the cats as they come, and the lady as she is.
 */
export const CAST = dressed(LIBRARY);
