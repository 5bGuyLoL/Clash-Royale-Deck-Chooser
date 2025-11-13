//Variables are Defined
var skill = 5;
var type = "Bait";
//Deal with functionality and moving through screens
playSound("assets/Music_new_menu_01.mp3");
onEvent("PlayButton", "click", function( ) {
  setScreen("DeckParameters");
});
onEvent("ResultsButton", "click", function( ) {
  setScreen("EndScreen");
  updateScreen();
});
onEvent("Back", "click", function( ) {
  setScreen("DeckParameters");
});
onEvent("BackHome", "click", function( ) {
  setScreen("TitleScreen");
});
onEvent("InfoLabel", "click", function( ) {
  setProperty("decktypeimage", "hidden", false);
  setProperty("InfoLabel", "hidden", true);
  setProperty("Exit", "hidden", false);
});
onEvent("Exit", "click", function( ) {
  setProperty("decktypeimage", "hidden", true);
  setProperty("Exit", "hidden", true);
  setProperty("InfoLabel", "hidden", false);
});
onEvent("Music", "click", function( ) {
  stopSound("assets/Music_new_menu_01.mp3");
  setProperty("Music", "hidden", true);
  setProperty("Mute", "hidden", false);
});
onEvent("Mute", "click", function( ) {
  playSound("assets/Music_new_menu_01.mp3");
  setProperty("Mute", "hidden", true);
  setProperty("Music", "hidden", false);
});
//Gathers Inputs from Users
onEvent("DeckTypeInput", "input", function( ) {
  type = getText("DeckTypeInput");
  updateScreen();
});
onEvent("skillslider", "input", function( ) {
  skill = getNumber("skillslider");
  updateScreen();
});
function updateScreen() {
  if (type == "Bait" && skill < 3) {
    setText("FinalDeckOutput", "Hyper-bait");
    setText("DeckInfo", "This deck includes: \n\n Skeleton Barrel \n Wall Breakers \n Dart Goblin \n Goblin Gang \n Princess \n Mini Pekka \n Electro Spirit \n Suspicious Bush \n\n This deck requires you to play extremely aggressive and overwhelm your opponent.");
  } else if (type == "Bait" && skill >= 3) {
    setText("FinalDeckOutput", "Classic Log Bait");
    setText("DeckInfo", "This deck includes: \n\n Goblin Barrel \n Knight \n Inferno Tower \n Princess \n Goblin Gang \n Ice Spirit \n Log \n Rocket \n\n Bait your opponents small spells and cycle back to you Goblin Barrel. Feel free to Rocket Cycle in triple elixir.");
  } else if (type == "Beatdown" && skill < 2) {
    setText("FinalDeckOutput", "Elixir Golem");
    setText("DeckInfo", "The deck includes: \n\n Elixir Golem \n Night Witch \n Electro Dragon \n Battle Healer \n Rage \n Skeletons \n Mirror \n Tornado \n\n In single elixir, try to defend (losing towers are okay). In double elixir, place your support troops and then elixir golem in front and three crown!");
  } else if (type == "Beatdown" && skill >= 2) {
    setText("FinalDeckOutput", "Giant Graveyard");
    setText("DeckInfo", "This deck includes: \n\n Witch \n Snowball \n Arrows \n Giant \n Graveyard \n Guards \n Minions \n Bowler \n\n Play defensively and build up an elixir lead. Then, have your Giant tank for your Graveyard and clear out swarms with spells \n ");
  } else if ((type == "Bridge Spam")) {
    setText("FinalDeckOutput", "P.E.K.K.A. Bridge Spam");
    setText("DeckInfo", "This deck includes: \n\n Battle Ram \n P.E.K.K.A. \n Bandit \n Royal Ghost \n Magic Archer \n Electro Wizard \n Fireball \n Zap \n\n The key to this deck is to build up an elixir lead through constant pressure, and defend large pushes with P.E.K.K.A");
  } else if (type == "Control" && skill <= 2 ) {
    setText("FinalDeckOutput", "Royal Giant");
    setText("DeckInfo", "This deck includes: \n\n Royal Giant \n Hunter \n Fisherman \n Spirit of Choice \n Skeletons \n Royal Ghost \n Barb Barrel \n Fireball \n\n Cycle to your Royale Giant and support with troops to get tower damage.");
  } else if (type == "Control" && skill > 2 ) {
    setText("FinalDeckOutput", "Miner Wallbreakers");
    setText("DeckInfo", "This deck includes: \n\n Miner \n Wallbreakers \n Spear Goblins \n Bats \n Poison \n Bomb Tower \n Knight \n Log \n\n Your defense is amazing in this deck, so play aggressively with the miner tanking for the wall breakers and other troops.");
  } else if (type == "Cycle" && skill <= 3) {
    setText("FinalDeckOutput", "Hog 2.6");
    setText("DeckInfo", "This deck includes: \n\n Hog Rider \n Musketeer \n Ice Golem \n Cannon \n Log \n Fireball \n Skeletons \n Ice Spirit \n\n Play defensively and outcycle your opponents building until they crumble.");
  }  else if (type == "Cycle" && skill > 3) { 
    setText("FinalDeckOutput", "2.9 Royal Hogs");
    setText("DeckInfo", "This deck includes: \n\n Royal Hogs \n Archer Queen \n Skeletons \n Ice Spirit \n Earthquake \n Royal Delivery \n Log \n Ice Golem \n\n Split your Hogs against splash-heavy decks and Archer Queen ability at the bridge. Cycle quickly and aggressively.");
  } else if (type == "Siege" && skill <= 3) {
    setText("FinalDeckOutput", "X-Bow");
    setText("DeckInfo", "This deck includes: \n\n X-Bow \n Archers \n Knight \n Skeletons \n Ice Spirit \n Fireball \n Log \n Tesla \n\n Play passively and exploit your opponents weaknesses. Don't be afraid to play a defensive X-Bow."); 
  } else if (type == "Siege" && skill > 3) {
    setText("FinalDeckOutput", "Mortar");
    setText("DeckInfo", "This deck includes: \n\n Mortar \n Rocket \n Knight \n Archers \n Arrows \n Skeletons \n Ice Spirit \n Log \n\n Play defensively, and Rocket Cycle if necessary.");
  }  else if (type == "Split Lane") {
    setText("FinalDeckOutput", "Recruits Hogs");
    setText("DeckInfo", "This deck includes: \n\n Royal Recruits \n Royal Hogs \n Flying Machine \n Goblin Cage \n Barbarian Barrel \n Zappies \n Electro Spirit \n Arrows \n\n Play defensively in single elixir. In double elixir, place Recruits and Hogs with Flying Machine in the middle. (repeat as needed)");
  }
    
  }
