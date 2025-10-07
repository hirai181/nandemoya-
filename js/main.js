$(function(){
/* ========================================== 
scrollTop() >= 300
Should be equal the the height of the header
========================================== */

// $(window).scroll(function(){
//   if ($(window).scrollTop() >= 300) {
//       $('nav').addClass('fixed-header');
//       $('nav div').addClass('visible-title');
//   }
//   else {
//       $('nav').removeClass('fixed-header');
//       $('nav div').removeClass('visible-title');
//   }
// });





 /*=================================================
  PICK UP スライダー
  ===================================================*/
  // カルーセル用 jQueryプラグイン「slick」の設定
  // マニュアル：https://kenwheeler.github.io/slick/
  $(".other").slick({
    arrows: false,
    // arrows: false：矢印ナビゲーションを非表示にします。

    // (dots: true,)
    // スライドショーにドットナビゲーション（現在のスライドを示すドット）が表示されます。

    centerMode: true,
    // centerMode: true：現在のスライドを中央に配置します。
    centerPadding: "100px",
    // centerPadding: "100px"：中央に配置されたスライドの左右の余白を指定します。
    slidesToShow: 3,
    // slidesToShow: 3：表示するスライドの数を指定します（1度に表示されるスライドの数）。
    autoplay: true,
    // autoplay: true：自動再生を有効にします。
    autoplaySpeed: 3000,
    // autoplaySpeed: 3000：自動再生の速度を指定します（ミリ秒単位）。
    responsive: [
      {
        breakpoint: 768,
        settings: {
          // ブレークポイント（デバイスの幅が768ピクセル以下の場合）では、
          centerPadding: "50px",
          slidesToShow: 1,
          // centerPaddingとslidesToShowの値が変更され、中央余白が"50px"に、表示されるスライドの数が1になります。
        },
      },
    ],
  });

    // ハンバーガーメニューをクリックした時
  $(".hamburger").on("click", function () {
    // toggleClassを使用することで、hamburgerクラスにactiveクラスが存在する場合は削除、
    // 存在しない場合を追加する処理を自動で行ってくれる
    $("header").toggleClass("open");
    $(this).toggleClass("active");
  });
  メニューのリンクをクリックした時
  $("#navi").on("click", function () {
    $("header").toggleClass("open");
  });

  });