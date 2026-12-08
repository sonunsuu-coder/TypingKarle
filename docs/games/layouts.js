/* TypingKarle — Hindi keyboard layouts for the typing games.
   Maps a physical US-QWERTY key to the Devanagari character it produces.
   Tables follow the standard exam layouts (InScript / Remington GAIL / Kruti Dev 010);
   edit a value here if your exam notice uses a variant. */
(function () {
  'use strict';

  function map(str) {
    // "key:char key:char ..." -> { key: char }, space separated, '␠' = space key
    var out = {};
    str.trim().split(/\s+/).forEach(function (pair) {
      var i = pair.indexOf(':');
      if (i < 1) return;
      out[pair.slice(0, i)] = pair.slice(i + 1);
    });
    return out;
  }

  var inscript = map(
    'D:अ E:आ F:इ R:ई G:उ T:ऊ +:ऋ !:ऍ S:ए W:ऐ |:ऑ A:ओ Q:औ ' +
    'k:क K:ख i:ग I:घ U:ङ ;:च ::छ p:ज P:झ }:ञ \':ट "":ठ [:ड {:ढ C:ण ' +
    'l:त L:थ o:द O:ध v:न h:प H:फ y:ब Y:भ c:म /:य j:र n:ल N:ळ b:व M:श <:ष m:स u:ह ' +
    ']:़ x:ं X:ँ _:ः e:ा f:ि r:ी g:ु t:ू =:ृ @:ॅ s:े w:ै \\\\:ॉ a:ो q:ौ d:् ' +
    '&:क्ष %:ज्ञ ^:त्र $:र् *:श्र #:्र >:। ' +
    '0:० 1:१ 2:२ 3:३ 4:४ 5:५ 6:६ 7:७ 8:८ 9:९'
  );

  var remington = map(
    'v:अ b:इ m:उ ):ऋ ,:ए ' +
    'd:क x:ग p:च N:छ t:ज >:झ V:ट B:ठ M:ड <:ढ r:त n:द u:न i:प Q:फ c:ब e:म ;:य ' +
    'j:र y:ल G:ळ o:व l:स g:ह ' +
    '`:़ a:ं #:ः A:ा k:ा f:ि h:ी q:ु w:ू =:ृ W:ॅ s:े S:ै +:् ' +
    'D:क् {:क्ष् [:ख् X:ग् ?:घ् P:च् T:ज् K:ज्ञ .:ण् R:त् (:त्र F:थ् *:द्ध ~:द्य }:द्व ' +
    '/:ध् U:न् I:प् C:ब् H:भ् E:म् ::रू Z:र् Y:ल् O:व् \':श् J:श्र "":ष् L:स् z:्र ' +
    '%-: ]:, -:; _:. !:। ^:‘ &:’ \\:( |:) $:* @:/'
  );

  var krutidev = map(
    'v:अ b:इ m:उ _:ऋ ,:ए ' +
    'd:क x:ग p:च N:छ t:ज >:झ V:ट B:ठ M:ड <:ढ r:त n:द u:न i:प Q:फ c:ब e:म ;:य ' +
    'j:र y:ल G:ळ o:व l:स g:ह ' +
    '+:़ a:ं %:ः k:ा f:ि h:ी q:ु w:ू `:ृ W:ॅ s:े S:ै ~:् ' +
    'D:क् {:क्ष् [:ख् X:ग् ?:घ् P:च् T:ज् K:ज्ञ .:ण् R:त् =:त्र F:थ् ):द्ध |:द्य }:द्व ' +
    '/:ध् U:न् I:प् C:ब् H:भ् E:म् #:रु ::रू Z:र् Y:ल् O:व् \':श् J:श्र "":ष् L:स् z:्र ' +
    '&:- ]:, (:"; \\:? -:. A:। ^:‘ *:’ @:/'
  );

  window.TypingKarleLayouts = {
    'remington-gail': { label: 'Remington GAIL', keys: remington },
    inscript: { label: 'InScript', keys: inscript },
    krutidev: { label: 'Kruti Dev', keys: krutidev },
  };
})();
